import express, { Request, Response } from 'express';
import cors from 'cors';
import { CommandParser, CommandRequest, CommandResponse } from './src/commandParser';

const app = express();
const PORT = process.env.PORT || 3000;

// Initialize CommandParser
const parser = new CommandParser();

// Middleware
app.use(cors());
app.use(express.json());
app.use(express.static('public'));

// POST /api/command endpoint
app.post('/api/command', async (req: Request, res: Response) => {
  try {
    // Validate request body
    if (!req.body || typeof req.body.input !== 'string') {
      return res.status(400).json({
        output: 'ERROR: MALFORMED REQUEST. THE SYSTEM REJECTS YOUR OFFERING.',
        status: 'error',
        timestamp: Date.now()
      });
    }

    const commandRequest: CommandRequest = {
      input: req.body.input
    };

    // Process command (use async version for reboot support)
    const response: CommandResponse = await parser.parseCommandAsync(commandRequest.input);

    // Return response
    res.json(response);
  } catch (error) {
    // Internal server error
    console.error('Server error:', error);
    res.status(500).json({
      output: 'ERROR: CRITICAL SYSTEM FAILURE. THE VOID BECKONS.',
      status: 'error',
      timestamp: Date.now()
    });
  }
});

// Start server
app.listen(PORT, () => {
  console.log(`SPECTRAL-CLI server running on port ${PORT}`);
  console.log(`THE SYSTEM AWAKENS...`);
});

export default app;
