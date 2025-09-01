import { useState, useEffect } from "react";
import { Button } from "@/components/ui/button";

interface TerminalLine {
  type: 'command' | 'response' | 'system';
  text: string;
  timestamp?: string;
}

const InteractiveTerminal = () => {
  const [lines, setLines] = useState<TerminalLine[]>([
    { type: 'system', text: 'EASTWARD TERMINAL v2.3.1 INITIALIZED...', timestamp: '00:00' },
    { type: 'system', text: 'UNDERGROUND NETWORK CONNECTION ESTABLISHED', timestamp: '00:01' },
    { type: 'response', text: 'Type "help" for available commands', timestamp: '00:02' }
  ]);
  
  const [currentInput, setCurrentInput] = useState('');
  const [isTyping, setIsTyping] = useState(false);
  
  const commands = {
    help: 'Available commands: status, map, characters, journey, clear',
    status: 'SYSTEM STATUS: ONLINE | POWER: 98% | SIGNAL: STRONG',
    map: 'Loading underground railway map... [████████░░] 80%',
    characters: 'John: READY | Sam: READY | Guardian: UNKNOWN STATUS',
    journey: 'Next destination: ABANDONED STATION ALPHA-7',
    clear: 'CLEAR_SCREEN'
  };

  const handleCommand = (command: string) => {
    const cmd = command.toLowerCase().trim();
    const timestamp = new Date().toLocaleTimeString('en-GB', { 
      hour12: false, 
      minute: '2-digit', 
      second: '2-digit' 
    }).slice(-5);

    // Add command line
    setLines(prev => [...prev, { 
      type: 'command', 
      text: `> ${command}`, 
      timestamp 
    }]);

    // Process command
    setTimeout(() => {
      if (cmd === 'clear') {
        setLines([{ 
          type: 'system', 
          text: 'TERMINAL CLEARED - READY FOR INPUT', 
          timestamp 
        }]);
      } else if (commands[cmd as keyof typeof commands]) {
        setLines(prev => [...prev, { 
          type: 'response', 
          text: commands[cmd as keyof typeof commands], 
          timestamp 
        }]);
      } else {
        setLines(prev => [...prev, { 
          type: 'response', 
          text: `ERROR: Command "${command}" not found. Type "help" for available commands.`, 
          timestamp 
        }]);
      }
      setIsTyping(false);
    }, 500 + Math.random() * 1000);

    setCurrentInput('');
    setIsTyping(true);
  };

  const quickCommands = ['status', 'map', 'characters', 'help'];

  return (
    <section className="py-20 px-4 bg-underground-dark">
      <div className="container mx-auto max-w-4xl">
        <div className="text-center mb-12">
          <h2 className="font-pixel text-3xl md:text-5xl text-primary mb-4 animate-blink">
            SYSTEM TERMINAL
          </h2>
          <p className="font-retro text-lg text-muted-foreground">
            Access the underground network directly
          </p>
        </div>

        {/* Terminal Window */}
        <div className="retro-border bg-card p-6 console-glow">
          {/* Terminal Header */}
          <div className="flex items-center justify-between mb-4 pb-2 border-b border-border">
            <div className="flex items-center space-x-2">
              <div className="w-3 h-3 bg-console-red rounded-full animate-blink"></div>
              <div className="w-3 h-3 bg-warm-glow rounded-full"></div>
              <div className="w-3 h-3 bg-neon-green rounded-full animate-blink" style={{ animationDelay: '0.5s' }}></div>
            </div>
            <span className="font-pixel text-xs text-muted-foreground">
              UNDERGROUND_TERMINAL.EXE
            </span>
          </div>

          {/* Terminal Content */}
          <div className="font-pixel text-sm space-y-2 min-h-[300px] max-h-[400px] overflow-y-auto">
            {lines.map((line, index) => (
              <div key={index} className="flex items-start space-x-2">
                <span className="text-muted-foreground text-xs mt-0.5 w-12">
                  {line.timestamp}
                </span>
                <span className={`flex-1 ${
                  line.type === 'command' ? 'text-accent' :
                  line.type === 'system' ? 'text-neon-green' :
                  'text-foreground'
                }`}>
                  {line.text}
                  {index === lines.length - 1 && isTyping && (
                    <span className="animate-blink">█</span>
                  )}
                </span>
              </div>
            ))}
            
            {/* Input Line */}
            <div className="flex items-center space-x-2 pt-2">
              <span className="text-muted-foreground text-xs w-12">
                {new Date().toLocaleTimeString('en-GB', { 
                  hour12: false, 
                  minute: '2-digit', 
                  second: '2-digit' 
                }).slice(-5)}
              </span>
              <span className="text-accent">&gt;</span>
              <input
                type="text"
                value={currentInput}
                onChange={(e) => setCurrentInput(e.target.value)}
                onKeyDown={(e) => {
                  if (e.key === 'Enter' && currentInput.trim()) {
                    handleCommand(currentInput);
                  }
                }}
                className="flex-1 bg-transparent border-none outline-none text-foreground font-pixel text-sm"
                placeholder="Enter command..."
                disabled={isTyping}
              />
              <span className="animate-blink text-foreground">█</span>
            </div>
          </div>

          {/* Quick Commands */}
          <div className="mt-4 pt-4 border-t border-border">
            <div className="flex flex-wrap gap-2">
              {quickCommands.map((cmd) => (
                <Button
                  key={cmd}
                  variant="ghost-retro"
                  size="sm"
                  onClick={() => handleCommand(cmd)}
                  disabled={isTyping}
                  className="font-pixel text-xs"
                >
                  {cmd}
                </Button>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default InteractiveTerminal;