# SPECTRAL-CLI

A haunted terminal web application that simulates an unsettling command-line interface with supernatural elements.

## Features

- 🖥️ Retro CRT terminal aesthetic with scanline effects
- 👻 Cryptic lore-based command responses
- ⌨️ Typewriter animation for responses
- 📜 Command history navigation with arrow keys
- 🔒 Input sanitization and security
- ⚡ Property-based testing for correctness

## Installation

```bash
npm install
```

## Running the Application

### Development Mode

```bash
npm run dev
```

### Production Mode

```bash
npm run build
npm start
```

The server will start on port 3000 (or the PORT environment variable).

Open your browser to `http://localhost:3000` to access the haunted terminal.

## Available Commands

- `help` - Display available commands
- `ls` - List spectral directory contents
- `date` - Show the eternal timestamp
- `whoami` - Query your fragmented identity
- `cd` - Attempt to escape (spoiler: you can't)
- `echo [text]` - Reverse and corrupt your message
- `ghost` - Initiate spectral scan
- `access` - Request system access
- `reboot` - Attempt system reboot (with delay)

## Testing

Run all tests:

```bash
npm test
```

The test suite includes:
- Property-based tests (100+ iterations per property)
- Unit tests for specific commands
- API endpoint tests
- CSS property validation

## Architecture

- **Backend**: Node.js + Express + TypeScript
- **Frontend**: Vanilla HTML/CSS/JavaScript
- **Testing**: Jest + fast-check (property-based testing)

## Project Structure

```
spectral-cli/
├── src/
│   ├── commandParser.ts      # Command processing logic
│   └── commandParser.test.ts # Property-based tests
├── public/
│   ├── index.html            # Terminal interface
│   ├── styles.css            # CRT visual effects
│   ├── terminal.js           # Frontend controller
│   └── styles.test.ts        # CSS tests
├── server.ts                 # Express server
├── server.test.ts            # API tests
└── package.json
```

## Development

The application follows spec-driven development with formal correctness properties validated through property-based testing.

## License

MIT
