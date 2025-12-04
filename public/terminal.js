// Terminal controller
const commandInput = document.getElementById('command-input');
const output = document.getElementById('output');
const processing = document.getElementById('processing');

// Command history
const commandHistory = [];
let historyIndex = -1;

// Send command to backend
async function sendCommand(input) {
  try {
    // Set timeout for request
    const controller = new AbortController();
    const timeoutId = setTimeout(() => controller.abort(), 10000);

    const response = await fetch('/api/command', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json'
      },
      body: JSON.stringify({ input }),
      signal: controller.signal
    });

    clearTimeout(timeoutId);

    if (!response.ok) {
      throw new Error('Network response was not ok');
    }

    const data = await response.json();
    
    // Validate JSON response
    if (!data || typeof data.output !== 'string' || !data.status) {
      throw new Error('Invalid response format');
    }

    return data;
  } catch (error) {
    // Handle different error types
    if (error.name === 'AbortError') {
      return {
        output: 'TIMEOUT. THE SYSTEM DOES NOT RESPOND.',
        status: 'error',
        timestamp: Date.now()
      };
    } else if (error instanceof SyntaxError) {
      return {
        output: 'CORRUPTED TRANSMISSION. DATA INTEGRITY COMPROMISED.',
        status: 'error',
        timestamp: Date.now()
      };
    } else {
      return {
        output: 'CONNECTION LOST. THE VOID CONSUMES.',
        status: 'error',
        timestamp: Date.now()
      };
    }
  }
}

// Typewriter animation
function typeWriter(text, callback) {
  const line = document.createElement('div');
  output.appendChild(line);
  
  let index = 0;
  
  function typeChar() {
    if (index < text.length) {
      line.textContent += text.charAt(index);
      index++;
      output.scrollTop = output.scrollHeight;
      setTimeout(typeChar, 30);
    } else {
      if (callback) callback();
    }
  }
  
  typeChar();
}

// Append output to terminal (instant, for commands)
function appendOutput(text) {
  const line = document.createElement('div');
  line.textContent = text;
  output.appendChild(line);
  output.scrollTop = output.scrollHeight;
}

// Handle keyboard input
commandInput.addEventListener('keydown', async (e) => {
  if (e.key === 'Enter') {
    const input = commandInput.value.trim();
    
    if (input) {
      // Add to history
      commandHistory.push(input);
      historyIndex = commandHistory.length;
      
      // Display command
      appendOutput(`$ ${input}`);
      
      // Clear input
      commandInput.value = '';
      
      // Disable input and show processing
      commandInput.disabled = true;
      processing.style.display = 'block';
      
      // Send command
      const response = await sendCommand(input);
      
      // Hide processing
      processing.style.display = 'none';
      
      // Display response with typewriter effect
      typeWriter(response.output, () => {
        // Re-enable input after typing completes
        commandInput.disabled = false;
        commandInput.focus();
      });
    }
  } else if (e.key === 'ArrowUp') {
    e.preventDefault();
    if (historyIndex > 0) {
      historyIndex--;
      commandInput.value = commandHistory[historyIndex];
    }
  } else if (e.key === 'ArrowDown') {
    e.preventDefault();
    if (historyIndex < commandHistory.length - 1) {
      historyIndex++;
      commandInput.value = commandHistory[historyIndex];
    } else {
      historyIndex = commandHistory.length;
      commandInput.value = '';
    }
  }
});

// Initial focus
commandInput.focus();
