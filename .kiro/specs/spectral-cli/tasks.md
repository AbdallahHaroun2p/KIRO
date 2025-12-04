# Implementation Plan

- [x] 1. Set up project structure and dependencies



  - Create project directory structure with src/ folder
  - Initialize package.json with TypeScript, Express, and Jest dependencies
  - Configure TypeScript compiler (tsconfig.json) for Node.js target
  - Set up Jest configuration for TypeScript
  - Install fast-check for property-based testing


  - _Requirements: 6.4, 6.5_

- [x] 2. Implement CommandParser module with core command mapping

  - Create src/commandParser.ts file with TypeScript interfaces (CommandRequest, CommandResponse)
  - Implement input sanitization function to remove/detect dangerous characters
  - Create CommandMap with all lore responses (help, ls, whoami, cd, ghost, access)

  - Implement basic command parsing logic to extract command and arguments
  - Implement parseCommand method that returns CommandResponse objects
  - _Requirements: 1.2, 1.3, 6.6_

- [x] 2.1 Write property test for input sanitization


  - **Property 2: Input sanitization**
  - **Validates: Requirements 1.2, 3.2**



- [x] 2.2 Write property test for valid command mapping


  - **Property 3: Valid command mapping**
  - **Validates: Requirements 1.3**

- [x] 2.3 Write property test for response structure

  - **Property 1: Response structure completeness**
  - **Validates: Requirements 1.4, 6.3**

- [x] 3. Implement special command handlers


  - Implement date command handler that includes current date and "3:07 AM, ETERNALLY"
  - Implement echo command handler that reverses input text and adds "(CORRUPTED)"
  - Implement unrecognized command handler that returns cryptic error message
  - Add empty input validation that returns error response
  - _Requirements: 2.3, 2.6, 2.10, 3.1_

- [x] 3.1 Write property test for echo reversal


  - **Property 4: Echo reversal**
  - **Validates: Requirements 2.6**

- [x] 3.2 Write property test for date command format

  - **Property 5: Date command format**
  - **Validates: Requirements 2.3**

- [x] 3.3 Write property test for unrecognized command handling

  - **Property 6: Unrecognized command handling**
  - **Validates: Requirements 2.10**

- [x] 3.4 Write property test for error status propagation

  - **Property 7: Error status propagation**
  - **Validates: Requirements 3.3**

- [x] 3.5 Write unit tests for specific commands


  - Test help command returns exact expected text
  - Test ls command returns directory listing
  - Test whoami command returns identity message
  - Test cd command returns access denied message
  - Test ghost command returns spectral scan result
  - Test access command returns password prompt
  - Test empty input returns error
  - _Requirements: 2.1, 2.2, 2.4, 2.5, 2.7, 2.8, 3.1_

- [x] 4. Implement Express server with API endpoint


  - Create server.ts file with Express application setup
  - Configure JSON body parser middleware
  - Implement POST /api/command endpoint that accepts CommandRequest
  - Integrate CommandParser into endpoint handler
  - Add error handling for malformed requests (return HTTP 400)
  - Add error handling for internal errors (return HTTP 500)
  - Start server on port 3000 (or environment variable PORT)
  - _Requirements: 6.1, 6.2, 1.4_

- [x] 4.1 Write unit test for API endpoint


  - Test POST /api/command endpoint exists and accepts requests
  - Test endpoint returns correct HTTP status codes
  - Test endpoint returns CommandResponse structure
  - _Requirements: 6.1, 6.2_

- [x] 5. Implement reboot command with delay


  - Add reboot command handler that returns initial message
  - Implement 2-second delay mechanism before returning full response
  - Ensure response includes both initial and failure messages
  - _Requirements: 2.9, 7.1, 7.2, 7.3, 7.4_

- [x] 5.1 Write unit test for reboot command


  - Test reboot command returns expected messages
  - Test 2-second delay is implemented
  - _Requirements: 2.9, 7.3_

- [x] 6. Create frontend HTML structure


  - Create index.html with terminal container div
  - Add output display area for command history
  - Add input line with prompt symbol ($) and input field
  - Add hidden processing indicator element with text "[PROCESSING...]"
  - Add scanline overlay div with appropriate CSS class
  - Link to CSS styles and JavaScript in HTML head/body
  - _Requirements: 4.1, 4.2, 5.5_

- [x] 7. Implement CRT visual effects with CSS


  - Set body background to black (#000000) and text color to bright green (#33FF33)
  - Apply monospace font family to terminal text
  - Create scanline overlay effect using ::after pseudo-element with repeating gradient
  - Implement subtle flicker/glitch animation using CSS keyframes
  - Style terminal container with appropriate padding and layout
  - Style input field to match terminal aesthetic (transparent background, green text, no border)
  - _Requirements: 4.1, 4.2, 4.3, 4.4_

- [x] 7.1 Write unit tests for CSS properties


  - Test background color is #000000
  - Test text color is #33FF33
  - Test font-family includes monospace
  - Test scanline overlay element exists
  - Test glitch animation is defined
  - _Requirements: 4.1, 4.2, 4.3, 4.4_

- [x] 8. Implement terminal JavaScript controller


  - Add event listener for Enter key on input field
  - Implement sendCommand function that POSTs to /api/command
  - Implement function to append output to terminal display area
  - Add error handling for network failures (display error in terminal)
  - Ensure input field is cleared after command submission
  - _Requirements: 1.1, 3.4_

- [x] 8.1 Write property test for API request transmission

  - **Property 13: API request transmission**
  - **Validates: Requirements 1.1**

- [x] 8.2 Write property test for error message display

  - **Property 12: Error message display**
  - **Validates: Requirements 3.4**

- [x] 9. Implement typewriter animation effect


  - Create typeWriter function that displays text character-by-character
  - Set 30-millisecond delay between each character
  - Accept callback parameter to execute when animation completes
  - Integrate typeWriter function into response display logic
  - _Requirements: 1.5, 5.1_

- [x] 9.1 Write property test for typewriter timing

  - **Property 8: Typewriter timing**
  - **Validates: Requirements 5.1**


- [ ] 9.2 Write property test for animation invocation
  - **Property 14: Typewriter animation invocation**


  - **Validates: Requirements 1.5**

- [ ] 10. Implement input field state management
  - Disable input field when command is submitted
  - Show processing indicator when command is submitted
  - Hide processing indicator when typewriter animation begins
  - Re-enable input field when typewriter animation completes

  - Restore focus to input field after re-enabling
  - _Requirements: 5.2, 5.3, 5.5, 5.6_


- [ ] 10.1 Write property test for input field state management
  - **Property 9: Input field state management**


  - **Validates: Requirements 5.2, 5.3**

- [ ] 10.2 Write property test for processing indicator lifecycle
  - **Property 11: Processing indicator lifecycle**
  - **Validates: Requirements 5.5, 5.6**

- [ ] 11. Implement command history navigation
  - Create commandHistory array to store submitted commands

  - Add commands to history array after submission
  - Add event listener for Up Arrow key press


  - Implement history navigation that cycles backwards through history
  - Populate input field with selected history command
  - Track current history index position
  - _Requirements: 5.4_

- [x] 11.1 Write property test for command history navigation


  - **Property 10: Command history navigation**
  - **Validates: Requirements 5.4**

- [ ] 12. Add comprehensive error handling to frontend
  - Handle fetch failures with appropriate error message display
  - Handle timeout scenarios (10-second timeout)
  - Handle invalid JSON responses



  - Ensure all errors maintain terminal state and re-enable input
  - Format all error messages to fit haunted terminal aesthetic
  - _Requirements: 3.4_

- [ ] 13. Final integration and polish
  - Test complete command flow end-to-end manually
  - Verify all visual effects render correctly
  - Ensure all commands work as specified
  - Test error scenarios display correctly
  - Verify command history works across multiple commands
  - Check responsive behavior and cross-browser compatibility
  - _Requirements: All_

- [ ] 14. Checkpoint - Ensure all tests pass
  - Ensure all tests pass, ask the user if questions arise.
