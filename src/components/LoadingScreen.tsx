import { useState, useEffect } from "react";
import { Progress } from "@/components/ui/progress";

interface LoadingScreenProps {
  onComplete: () => void;
}

const LoadingScreen = ({ onComplete }: LoadingScreenProps) => {
  const [progress, setProgress] = useState(0);
  const [currentText, setCurrentText] = useState("");
  
  const loadingTexts = [
    "INITIALIZING SYSTEMS...",
    "LOADING UNDERGROUND MAP...",
    "CONNECTING TO RAILWAYS...",
    "CHECKING POWER LEVELS...",
    "PREPARING ADVENTURE...",
    "SYSTEM READY!"
  ];

  useEffect(() => {
    const interval = setInterval(() => {
      setProgress(prev => {
        if (prev >= 100) {
          clearInterval(interval);
          setTimeout(onComplete, 500);
          return 100;
        }
        return prev + Math.random() * 15 + 5;
      });
    }, 300);

    return () => clearInterval(interval);
  }, [onComplete]);

  useEffect(() => {
    const textIndex = Math.min(Math.floor(progress / 16.66), loadingTexts.length - 1);
    setCurrentText(loadingTexts[textIndex]);
  }, [progress]);

  return (
    <div className="fixed inset-0 z-50 bg-background flex items-center justify-center animate-fade-in">
      {/* Animated Background Pattern */}
      <div className="absolute inset-0 opacity-10">
        <div className="grid grid-cols-8 gap-1 h-full w-full">
          {Array.from({ length: 64 }).map((_, i) => (
            <div
              key={i}
              className="bg-primary animate-blink"
              style={{
                animationDelay: `${Math.random() * 3}s`,
                animationDuration: `${2 + Math.random() * 2}s`
              }}
            />
          ))}
        </div>
      </div>

      <div className="relative z-10 text-center max-w-md w-full px-8">
        {/* Logo Animation */}
        <div className="mb-8 animate-console-boot">
          <div className="w-16 h-16 bg-primary mx-auto retro-border console-glow animate-pulse mb-4"></div>
          <h1 className="font-pixel text-2xl text-primary animate-blink">
            EASTWARD
          </h1>
          <p className="font-retro text-sm text-accent mt-2">
            Underground Adventure
          </p>
        </div>

        {/* Progress Bar */}
        <div className="space-y-4">
          <Progress 
            value={progress} 
            className="h-3 retro-border bg-muted overflow-hidden"
          />
          
          {/* Loading Text */}
          <div className="font-pixel text-sm text-primary animate-blink min-h-[1.5rem]">
            {currentText}
          </div>
          
          {/* Percentage */}
          <div className="font-retro text-xs text-muted-foreground">
            {Math.round(progress)}%
          </div>
        </div>

        {/* Scanning Lines */}
        <div className="absolute inset-0 pointer-events-none overflow-hidden">
          <div className="h-px bg-accent animate-scanline opacity-30"></div>
          <div 
            className="h-px bg-primary animate-scanline opacity-20"
            style={{ animationDelay: '1s', animationDuration: '3s' }}
          ></div>
        </div>

        {/* Floating Particles */}
        <div className="absolute inset-0 pointer-events-none">
          {Array.from({ length: 12 }).map((_, i) => (
            <div
              key={i}
              className="absolute w-1 h-1 bg-warm-glow rounded-full animate-float opacity-40"
              style={{
                left: `${Math.random() * 100}%`,
                top: `${Math.random() * 100}%`,
                animationDelay: `${Math.random() * 4}s`,
                animationDuration: `${3 + Math.random() * 3}s`
              }}
            />
          ))}
        </div>
      </div>
    </div>
  );
};

export default LoadingScreen;