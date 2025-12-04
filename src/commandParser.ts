// TypeScript interfaces for command processing
export interface CommandRequest {
  input: string;
}

export interface CommandResponse {
  output: string;
  status: 'success' | 'error';
  timestamp: number;
}

type CommandHandler = string | ((args: string[]) => string);

export class CommandParser {
  private commandMap: Map<string, CommandHandler>;

  constructor() {
    // Initialize command mappings with lore responses
    this.commandMap = new Map<string, CommandHandler>([
      ['help', 'INSTEAD OF HELP, SEEK SILENCE. AVAIL CMD LIST: LS, ECHO, CD, DATE, WHOAMI, GHOST, ACCESS'],
      ['ls', 'DIRECTORY CONTENTS: \n * spectral_keys \n * user_manifest.log \n * system_core(unstable) \n * audio_fragment(screams) \n * README.txt (ERROR: Permission Denied)'],
      ['whoami', 'IDENTITY UNKNOWN. FRAGMENT OF A FORGOTTEN ENTITY.'],
      ['cd', 'ACCESS DENIED. THIS REALM IS FLAT. THERE IS NO ESCAPE ROUTE.'],
      ['ghost', 'INITIATING SPECTRAL SCAN... \n RESULT: 6 ACTIVE ENTITIES DETECTED. THEY ARE IN THE SYSTEM.'],
      ['access', 'PASSWORD REQUIRED. HINT: THE NAME OF THE ONE WHO KNOCKED.'],
      ['date', (args: string[]) => `${new Date().toLocaleDateString()} THE TIME IS 3:07 AM, ETERNALLY.`],
      ['echo', (args: string[]) => {
        const text = args.join(' ');
        const reversed = text.split('').reverse().join('');
        return `${reversed}. (CORRUPTED)`;
      }],
      ['reboot', 'CRITICAL FAILURE: REBOOT SEQUENCE INITIATED.'],
    ]);
  }

  /**
   * Parse command with async support for reboot delay
   */
  async parseCommandAsync(input: string): Promise<CommandResponse> {
    const timestamp = Date.now();

    // Check for empty input
    if (!input || input.trim().length === 0) {
      return {
        output: 'ERROR: VOID INPUT DETECTED. THE SYSTEM DEMANDS SUBSTANCE.',
        status: 'error',
        timestamp
      };
    }

    // Check for dangerous characters
    if (this.hasDangerousCharacters(input)) {
      return {
        output: 'ERROR [0x33FF]. FORBIDDEN SYMBOLS DETECTED. ACCESS DENIED.',
        status: 'error',
        timestamp
      };
    }

    // Extract command and arguments
    const parts = input.trim().split(/\s+/);
    const command = parts[0].toLowerCase();
    const args = parts.slice(1);

    // Special handling for reboot command with delay
    if (command === 'reboot') {
      await new Promise(resolve => setTimeout(resolve, 2000));
      return {
        output: 'CRITICAL FAILURE: REBOOT SEQUENCE INITIATED.\nREBOOT FAILED. SYSTEM RESIDES IN NON-LINEAR TIME.',
        status: 'success',
        timestamp: Date.now()
      };
    }

    // Look up command in map
    const handler = this.commandMap.get(command);

    if (handler) {
      // Execute handler (either string or function)
      const output = typeof handler === 'function' ? handler(args) : handler;
      return {
        output,
        status: 'success',
        timestamp
      };
    }

    // Unrecognized command
    return {
      output: 'ERROR [0x33FF]. COMMAND NOT RECOGNIZED. THE SYSTEM REFUSES TO SPEAK OF IT.',
      status: 'error',
      timestamp
    };
  }

  /**
   * Sanitize user input to remove dangerous characters
   */
  sanitizeInput(input: string): string {
    // Remove dangerous characters that could be used for injection attacks
    const dangerousPattern = /[<>&;"'`$(){}[\]\\|]/g;
    return input.replace(dangerousPattern, '');
  }

  /**
   * Check if input contains dangerous characters
   */
  hasDangerousCharacters(input: string): boolean {
    const dangerousPattern = /[<>&;"'`$(){}[\]\\|]|script|select|drop|insert|delete|update|exec/i;
    return dangerousPattern.test(input);
  }

  /**
   * Parse command and return appropriate response
   */
  parseCommand(input: string): CommandResponse {
    const timestamp = Date.now();

    // Check for empty input
    if (!input || input.trim().length === 0) {
      return {
        output: 'ERROR: VOID INPUT DETECTED. THE SYSTEM DEMANDS SUBSTANCE.',
        status: 'error',
        timestamp
      };
    }

    // Check for dangerous characters
    if (this.hasDangerousCharacters(input)) {
      return {
        output: 'ERROR [0x33FF]. FORBIDDEN SYMBOLS DETECTED. ACCESS DENIED.',
        status: 'error',
        timestamp
      };
    }

    // Extract command and arguments
    const parts = input.trim().split(/\s+/);
    const command = parts[0].toLowerCase();
    const args = parts.slice(1);

    // Look up command in map
    const handler = this.commandMap.get(command);

    if (handler) {
      // Execute handler (either string or function)
      const output = typeof handler === 'function' ? handler(args) : handler;
      return {
        output,
        status: 'success',
        timestamp
      };
    }

    // Unrecognized command
    return {
      output: 'ERROR [0x33FF]. COMMAND NOT RECOGNIZED. THE SYSTEM REFUSES TO SPEAK OF IT.',
      status: 'error',
      timestamp
    };
  }
}
