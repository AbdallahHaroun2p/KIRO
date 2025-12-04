# Design Document

## Overview

SPECTRAL-CLI is a full-stack web application that creates an immersive haunted terminal experience. The architecture consists of a TypeScript/Node.js backend serving a REST API and a single-page HTML/CSS/JavaScript frontend. The backend uses Express to handle command processing through a dedicated CommandParser module, while the frontend implements a retro CRT terminal aesthetic with scanline effects, typing animations, and interactive command history.

The application follows a client-server architecture where the frontend captures user input, sends it to the backend for processing against a fixed lore dataset, and renders the cryptic responses with visual effects that simulate a corrupted terminal display.

## Architecture

### System Architecture

```
┌─────────────────────────────────────┐
│         Frontend (Browser)          │
│  ┌───────────────────────────────┐  │
│  │   Terminal Interface (HTML)   │  │
│  │  - Input capture              │  │
│  │  - Typewriter animation       │  │
│  │  - Command history            │  │
│  │  - CRT visual effects         │  │
│  └───────────┬───────────────────┘  │
│              │ HTTP POST             │
│              │ /api/command          │
└──────────────┼───────────────────────┘
               │
               ▼
┌─────────────────────────────────────┐
│      Backend (Node.js/Express)      │
│  ┌───────────────────────────────┐  │
│  │      Express Server           │  │
│  │    (server.ts)                │  │
│  │  - Route handling             │  │
│  │  - Request validation         │  │
│  │  - Response formatting        │  │
│  └───────────┬───────────────────┘  │
│              │                       │
│  ┌───────────▼───────────────────┐  │
│  │    CommandParser Module       │  │
│  │  (src/commandParser.ts)       │  │
│  │  - Input sanitization         │  │
│  │  - Command mapping            │  │
│  │  - Lore response retrieval    │  │
│  └───────────────────────────────┘  │
└─────────────────────────────────────┘
```

### Technology Stack

- **Backend**: Node.js with Express framework, TypeScript for type safety
- **Frontend**: Vanilla HTML5, CSS3, JavaScript (ES6+)
- **Communication**: REST API with JSON payloads
- **Development**: TypeScript compiler, Node.js runtime

### Design Decisions

1. **Single Express Application**: Consolidates all backend logic into one server for simplicity and ease of deployment
2. **Fixed Lore Dataset**: Commands map to pre-defined responses stored in-memory for fast retrieval and consistent narrative
3. **Vanilla JavaScript Frontend**: Avoids framework overhead to maintain the lightweight, retro aesthetic
4. **CSS-Based Visual Effects**: Uses pseudo-elements and animations for scanlines and glitches without JavaScript canvas complexity

## Components and Interfaces

### Backend Components

#### 1. Express Server (server.ts)

**Responsibilities:**
- Initialize Express application
- Configure middleware (JSON body parser, CORS if needed)
- Define POST /api/command endpoint
- Handle errors and return appropriate HTTP status codes
- Start HTTP server on specified port

**Key Functions:**
```typescript
app.post('/api/command', async (req, res) => {
  // Validate request body
  // Call CommandParser
  // Return formatted response
});
```

#### 2. CommandParser Module (src/commandParser.ts)

**Responsibilities:**
- Sanitize user input to prevent injection attacks
- Parse command and arguments
- Map commands to lore responses
- Handle special command logic (echo reversal, date formatting, reboot delay)
- Return structured response objects

**Key Class/Module Structure:**
```typescript
class CommandParser {
  private commandMap: Map<string, string | Function>;
  
  constructor() {
    // Initialize command mappings
  }
  
  sanitizeInput(input: string): string {
    // Remove dangerous characters
  }
  
  parseCommand(input: string): CommandResponse {
    // Extract command and args
    // Look up in commandMap
    // Execute special logic if needed
    // Return response
  }
}
```

### Frontend Components

#### 1. Terminal Interface (index.html)

**Structure:**
- Container div for terminal output history
- Input field for command entry
- Processing indicator element
- CSS overlay for scanline effect

**Key Elements:**
```html
<div id="terminal">
  <div id="output"></div>
  <div id="input-line">
    <span class="prompt">$</span>
    <input type="text" id="command-input" />
  </div>
  <div id="processing" style="display:none;">[PROCESSING...]</div>
</div>
<div class="scanlines"></div>
```

#### 2. Terminal Controller (JavaScript in index.html)

**Responsibilities:**
- Capture user input on Enter key
- Maintain command history array
- Handle Up Arrow key for history navigation
- Send HTTP POST requests to backend
- Manage typewriter animation
- Toggle input field disabled state
- Show/hide processing indicator

**Key Functions:**
```javascript
async function sendCommand(input) {
  // POST to /api/command
  // Return response
}

function typeWriter(text, callback) {
  // Animate character-by-character display
}

function addToHistory(command) {
  // Store in history array
}

function navigateHistory(direction) {
  // Cycle through previous commands
}
```

## Data Models

### TypeScript Interfaces

#### CommandRequest
```typescript
interface CommandRequest {
  input: string;
}
```

**Fields:**
- `input`: Raw command string entered by user (required, non-empty)

#### CommandResponse
```typescript
interface CommandResponse {
  output: string;
  status: 'success' | 'error';
  timestamp: number;
}
```

**Fields:**
- `output`: The lore response text to display (required)
- `status`: Indicates whether command was processed successfully (required)
- `timestamp`: Unix timestamp in milliseconds when response was generated (required)

### CommandMap Data Structure

The CommandParser maintains an internal mapping of commands to responses:

```typescript
type CommandHandler = string | ((args: string[]) => string);

const commandMap: Map<string, CommandHandler> = new Map([
  ['help', 'INSTEAD OF HELP, SEEK SILENCE. AVAIL CMD LIST: LS, ECHO, CD, DATE, WHOAMI, GHOST, ACCESS'],
  ['ls', 'DIRECTORY CONTENTS: \n * spectral_keys \n * user_manifest.log \n * system_core(unstable) \n * audio_fragment(screams) \n * README.txt (ERROR: Permission Denied)'],
  ['date', () => `${new Date().toLocaleDateString()} THE TIME IS 3:07 AM, ETERNALLY.`],
  ['whoami', 'IDENTITY UNKNOWN. FRAGMENT OF A FORGOTTEN ENTITY.'],
  ['cd', 'ACCESS DENIED. THIS REALM IS FLAT. THERE IS NO ESCAPE ROUTE.'],
  ['echo', (args) => `${args.join(' ').split('').reverse().join('')}. (CORRUPTED)`],
  ['ghost', 'INITIATING SPECTRAL SCAN... \n RESULT: 6 ACTIVE ENTITIES DETECTED. THEY ARE IN THE SYSTEM.'],
  ['access', 'PASSWORD REQUIRED. HINT: THE NAME OF THE ONE WHO KNOCKED.'],
  ['reboot', 'CRITICAL FAILURE: REBOOT SEQUENCE INITIATED.'],
  // Default handler for unrecognized commands
]);
```

### Command History Array

Frontend maintains a simple array structure:

```javascript
const commandHistory = []; // Array<string>
let historyIndex = -1;
```


## Correctness Properties

*A property is a characteristic or behavior that should hold true across all valid executions of a system—essentially, a formal statement about what the system should do. Properties serve as the bridge between human-readable specifications and machine-verifiable correctness guarantees.*

### Property 1: Response structure completeness
*For any* command input, the backend response should always contain exactly three fields: output (string), status (success or error), and timestamp (number)
**Validates: Requirements 1.4, 6.3**

### Property 2: Input sanitization
*For any* input string containing dangerous characters (e.g., <, >, &, script tags, SQL injection patterns), the CommandParser should either sanitize them or return an error status
**Validates: Requirements 1.2, 3.2**

### Property 3: Valid command mapping
*For any* recognized command from the valid command set (help, ls, date, whoami, cd, echo, ghost, access, reboot), the CommandParser should return a success status with the corresponding lore response
**Validates: Requirements 1.3**

### Property 4: Echo reversal
*For any* text provided to the echo command, the output should contain the input text reversed character-by-character
**Validates: Requirements 2.6**

### Property 5: Date command format
*For any* execution of the date command, the output should contain both the current date and the string "3:07 AM, ETERNALLY"
**Validates: Requirements 2.3**

### Property 6: Unrecognized command handling
*For any* command string that is not in the valid command set, the CommandParser should return an error status with a cryptic error message
**Validates: Requirements 2.10**

### Property 7: Error status propagation
*For any* error condition (empty input, dangerous input, unrecognized command), the response status field should be set to "error"
**Validates: Requirements 3.3**

### Property 8: Typewriter timing
*For any* response text of length N characters, the typewriter animation should take approximately N × 30 milliseconds to complete
**Validates: Requirements 5.1**

### Property 9: Input field state management
*For any* command submission, the input field should be disabled during response typing and re-enabled with focus when typing completes
**Validates: Requirements 5.2, 5.3**

### Property 10: Command history navigation
*For any* non-empty command history, pressing the Up Arrow key should populate the input field with the previous command in the history array
**Validates: Requirements 5.4**

### Property 11: Processing indicator lifecycle
*For any* command submission, the processing indicator should be visible after submission and hidden before the typewriter animation begins
**Validates: Requirements 5.5, 5.6**

### Property 12: Error message display
*For any* response with error status, the Terminal Interface should display the error output text in the terminal
**Validates: Requirements 3.4**

### Property 13: API request transmission
*For any* user input submitted via Enter key, the Terminal Interface should send an HTTP POST request to /api/command with the input in the request body
**Validates: Requirements 1.1**

### Property 14: Typewriter animation invocation
*For any* response received from the backend, the Terminal Interface should invoke the typewriter function with the response output text
**Validates: Requirements 1.5**

## Error Handling

### Backend Error Handling

**Input Validation Errors:**
- Empty input: Return `{ output: "ERROR: VOID INPUT DETECTED. THE SYSTEM DEMANDS SUBSTANCE.", status: "error", timestamp: Date.now() }`
- Dangerous characters detected: Return `{ output: "ERROR [0x33FF]. FORBIDDEN SYMBOLS DETECTED. ACCESS DENIED.", status: "error", timestamp: Date.now() }`
- Malformed request body: Return HTTP 400 with error message

**Command Processing Errors:**
- Unrecognized command: Return `{ output: "ERROR [0x33FF]. COMMAND NOT RECOGNIZED. THE SYSTEM REFUSES TO SPEAK OF IT.", status: "error", timestamp: Date.now() }`
- Internal server error: Return HTTP 500 with generic error message (avoid exposing stack traces)

**Special Command Handling:**
- Echo with no arguments: Treat as empty echo, return reversed empty string
- CD with different arguments: All CD variations return the same access denied message

### Frontend Error Handling

**Network Errors:**
- Failed fetch request: Display "CONNECTION LOST. THE VOID CONSUMES." in terminal
- Timeout: Display "TIMEOUT. THE SYSTEM DOES NOT RESPOND." after 10 seconds
- Invalid JSON response: Display "CORRUPTED TRANSMISSION. DATA INTEGRITY COMPROMISED."

**UI State Errors:**
- Animation interrupted: Clear any pending timeouts and reset input field state
- History navigation on empty history: Do nothing, keep input field empty
- Rapid command submission: Queue commands or ignore while processing

### Error Recovery

- All errors should maintain terminal state (previous output remains visible)
- Input field should always be re-enabled after error display
- Error messages should fit the haunted terminal aesthetic
- No error should crash the application or leave it in an unusable state

## Testing Strategy

### Unit Testing

The application will use **Jest** as the testing framework for both backend and frontend unit tests.

**Backend Unit Tests (CommandParser):**
- Test each specific command returns its exact expected lore response (help, ls, whoami, cd, ghost, access)
- Test empty input returns error status
- Test the reboot command sequence including the 2-second delay
- Test request/response interface conformance
- Test Express endpoint returns correct HTTP status codes

**Frontend Unit Tests (Terminal Interface):**
- Test specific CSS properties (background color #000000, text color #33FF33, monospace font)
- Test scanline overlay element exists with correct CSS class
- Test glitch animation is defined in CSS
- Test processing indicator element exists
- Test POST endpoint is /api/command

### Property-Based Testing

The application will use **fast-check** (for JavaScript/TypeScript) as the property-based testing library.

**Configuration:**
- Each property-based test MUST run a minimum of 100 iterations
- Each property-based test MUST include a comment tag in this exact format: `**Feature: spectral-cli, Property {number}: {property_text}**`
- Each correctness property MUST be implemented by a SINGLE property-based test

**Property-Based Tests:**

1. **Response Structure Test**: Generate random command strings, verify all responses contain output, status, and timestamp fields with correct types
2. **Input Sanitization Test**: Generate strings with dangerous characters (<, >, &, script, SELECT, DROP, etc.), verify they are sanitized or rejected
3. **Valid Command Mapping Test**: Test all valid commands return success status and non-empty output
4. **Echo Reversal Test**: Generate random text strings, verify echo command returns reversed text
5. **Date Format Test**: Execute date command multiple times, verify output always contains current date and "3:07 AM, ETERNALLY"
6. **Unrecognized Command Test**: Generate random invalid command strings, verify all return error status
7. **Error Status Test**: Generate various error conditions, verify status field is always "error"
8. **Typewriter Timing Test**: Generate responses of varying lengths, verify animation duration is approximately length × 30ms
9. **Input State Test**: Simulate command submissions, verify input field disabled/enabled states
10. **History Navigation Test**: Build command history arrays of varying lengths, verify Up Arrow retrieves correct previous commands
11. **Processing Indicator Test**: Simulate command lifecycle, verify indicator visibility states
12. **Error Display Test**: Generate error responses, verify error text appears in terminal output
13. **API Request Test**: Simulate user input, verify POST request is made with correct payload
14. **Animation Invocation Test**: Simulate backend responses, verify typewriter function is called with response text

### Integration Testing

- Test complete command flow: user input → API request → backend processing → response → typewriter display
- Test error flow: invalid input → error response → error display
- Test command history: multiple commands → history array → Up Arrow navigation
- Test visual effects render correctly in actual browser environment

### Testing Approach

The testing strategy follows a dual approach:
- **Unit tests** verify specific examples, edge cases, and concrete behaviors
- **Property-based tests** verify universal properties hold across all inputs
- Together they provide comprehensive coverage: unit tests catch specific bugs, property tests verify general correctness

