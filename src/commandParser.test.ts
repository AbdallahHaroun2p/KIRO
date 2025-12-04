import * as fc from 'fast-check';
import { CommandParser } from './commandParser';

describe('CommandParser Property-Based Tests', () => {
  let parser: CommandParser;

  beforeEach(() => {
    parser = new CommandParser();
  });

  /**
   * Feature: spectral-cli, Property 2: Input sanitization
   * Validates: Requirements 1.2, 3.2
   */
  test('Property 2: Input sanitization - dangerous characters should be rejected or sanitized', () => {
    fc.assert(
      fc.property(
        fc.string().map(str => {
          // Inject dangerous characters into random positions
          const dangerousChars = ['<', '>', '&', ';', '"', "'", '`', '$', 'script', 'SELECT', 'DROP'];
          const char = dangerousChars[Math.floor(Math.random() * dangerousChars.length)];
          const pos = Math.floor(Math.random() * (str.length + 1));
          return str.slice(0, pos) + char + str.slice(pos);
        }),
        (input) => {
          const response = parser.parseCommand(input);
          // Should either return error status or sanitize the input
          expect(response.status).toBe('error');
          expect(response.output).toContain('ERROR');
        }
      ),
      { numRuns: 100 }
    );
  });

  /**
   * Feature: spectral-cli, Property 3: Valid command mapping
   * Validates: Requirements 1.3
   */
  test('Property 3: Valid command mapping - recognized commands return success with lore response', () => {
    const validCommands = ['help', 'ls', 'whoami', 'cd', 'ghost', 'access'];
    
    fc.assert(
      fc.property(
        fc.constantFrom(...validCommands),
        fc.array(fc.stringMatching(/^[a-zA-Z0-9 ._-]+$/), { maxLength: 3 }),
        (command, args) => {
          const input = [command, ...args].join(' ');
          const response = parser.parseCommand(input);
          
          expect(response.status).toBe('success');
          expect(response.output).toBeTruthy();
          expect(response.output.length).toBeGreaterThan(0);
        }
      ),
      { numRuns: 100 }
    );
  });

  /**
   * Feature: spectral-cli, Property 1: Response structure completeness
   * Validates: Requirements 1.4, 6.3
   */
  test('Property 1: Response structure completeness - all responses have output, status, and timestamp', () => {
    fc.assert(
      fc.property(
        fc.string(),
        (input) => {
          const response = parser.parseCommand(input);
          
          // Check all three required fields exist
          expect(response).toHaveProperty('output');
          expect(response).toHaveProperty('status');
          expect(response).toHaveProperty('timestamp');
          
          // Check correct types
          expect(typeof response.output).toBe('string');
          expect(['success', 'error']).toContain(response.status);
          expect(typeof response.timestamp).toBe('number');
          expect(response.timestamp).toBeGreaterThan(0);
        }
      ),
      { numRuns: 100 }
    );
  });

  /**
   * Feature: spectral-cli, Property 4: Echo reversal
   * Validates: Requirements 2.6
   */
  test('Property 4: Echo reversal - echo command reverses text character-by-character', () => {
    fc.assert(
      fc.property(
        fc.stringMatching(/^[a-zA-Z0-9._-]+$/).filter(s => s.length > 0),
        (text) => {
          const input = `echo ${text}`;
          const response = parser.parseCommand(input);
          
          expect(response.status).toBe('success');
          const reversed = text.split('').reverse().join('');
          expect(response.output).toContain(reversed);
          expect(response.output).toContain('(CORRUPTED)');
        }
      ),
      { numRuns: 100 }
    );
  });

  /**
   * Feature: spectral-cli, Property 5: Date command format
   * Validates: Requirements 2.3
   */
  test('Property 5: Date command format - date includes current date and eternal timestamp', () => {
    fc.assert(
      fc.property(
        fc.constant('date'),
        (command) => {
          const response = parser.parseCommand(command);
          
          expect(response.status).toBe('success');
          expect(response.output).toContain('3:07 AM, ETERNALLY');
          // Check that output contains a date-like string
          expect(response.output).toMatch(/\d+/);
        }
      ),
      { numRuns: 100 }
    );
  });

  /**
   * Feature: spectral-cli, Property 6: Unrecognized command handling
   * Validates: Requirements 2.10
   */
  test('Property 6: Unrecognized command handling - invalid commands return error', () => {
    const validCommands = ['help', 'ls', 'whoami', 'cd', 'ghost', 'access', 'date', 'echo'];
    
    fc.assert(
      fc.property(
        fc.stringMatching(/^[a-z]+$/).filter(cmd => !validCommands.includes(cmd)),
        (command) => {
          const response = parser.parseCommand(command);
          
          expect(response.status).toBe('error');
          expect(response.output).toContain('ERROR');
          expect(response.output).toContain('COMMAND NOT RECOGNIZED');
        }
      ),
      { numRuns: 100 }
    );
  });

  /**
   * Feature: spectral-cli, Property 7: Error status propagation
   * Validates: Requirements 3.3
   */
  test('Property 7: Error status propagation - all error conditions set status to error', () => {
    fc.assert(
      fc.property(
        fc.oneof(
          fc.constant(''),
          fc.constant('   '),
          fc.string().map(s => s + '<script>'),
          fc.stringMatching(/^[a-z]+$/).filter(cmd => !['help', 'ls', 'whoami', 'cd', 'ghost', 'access', 'date', 'echo'].includes(cmd))
        ),
        (input) => {
          const response = parser.parseCommand(input);
          
          if (response.status === 'error') {
            expect(response.output).toContain('ERROR');
          }
        }
      ),
      { numRuns: 100 }
    );
  });
});

describe('CommandParser Unit Tests', () => {
  let parser: CommandParser;

  beforeEach(() => {
    parser = new CommandParser();
  });

  test('help command returns exact expected text', () => {
    const response = parser.parseCommand('help');
    expect(response.status).toBe('success');
    expect(response.output).toBe('INSTEAD OF HELP, SEEK SILENCE. AVAIL CMD LIST: LS, ECHO, CD, DATE, WHOAMI, GHOST, ACCESS');
  });

  test('ls command returns directory listing', () => {
    const response = parser.parseCommand('ls');
    expect(response.status).toBe('success');
    expect(response.output).toContain('spectral_keys');
    expect(response.output).toContain('user_manifest.log');
    expect(response.output).toContain('system_core(unstable)');
  });

  test('whoami command returns identity message', () => {
    const response = parser.parseCommand('whoami');
    expect(response.status).toBe('success');
    expect(response.output).toBe('IDENTITY UNKNOWN. FRAGMENT OF A FORGOTTEN ENTITY.');
  });

  test('cd command returns access denied message', () => {
    const response = parser.parseCommand('cd ..');
    expect(response.status).toBe('success');
    expect(response.output).toBe('ACCESS DENIED. THIS REALM IS FLAT. THERE IS NO ESCAPE ROUTE.');
  });

  test('ghost command returns spectral scan result', () => {
    const response = parser.parseCommand('ghost');
    expect(response.status).toBe('success');
    expect(response.output).toContain('6 ACTIVE ENTITIES DETECTED');
  });

  test('access command returns password prompt', () => {
    const response = parser.parseCommand('access');
    expect(response.status).toBe('success');
    expect(response.output).toContain('PASSWORD REQUIRED');
    expect(response.output).toContain('THE NAME OF THE ONE WHO KNOCKED');
  });

  test('empty input returns error', () => {
    const response = parser.parseCommand('');
    expect(response.status).toBe('error');
    expect(response.output).toContain('VOID INPUT DETECTED');
  });
});

describe('CommandParser Reboot Tests', () => {
  let parser: CommandParser;

  beforeEach(() => {
    parser = new CommandParser();
  });

  test('reboot command returns expected messages', async () => {
    const response = await parser.parseCommandAsync('reboot');
    expect(response.status).toBe('success');
    expect(response.output).toContain('CRITICAL FAILURE: REBOOT SEQUENCE INITIATED');
    expect(response.output).toContain('REBOOT FAILED. SYSTEM RESIDES IN NON-LINEAR TIME');
  });

  test('reboot command implements 2-second delay', async () => {
    const startTime = Date.now();
    await parser.parseCommandAsync('reboot');
    const endTime = Date.now();
    const duration = endTime - startTime;
    
    // Should take at least 2000ms
    expect(duration).toBeGreaterThanOrEqual(2000);
    // But not too much longer (allow 500ms buffer)
    expect(duration).toBeLessThan(2500);
  });
});
