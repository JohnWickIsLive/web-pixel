import { useEffect, useState } from "react";

const ScrollIndicator = () => {
  const [scrollProgress, setScrollProgress] = useState(0);
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      const totalHeight = document.documentElement.scrollHeight - window.innerHeight;
      const currentProgress = window.scrollY;
      const percentage = (currentProgress / totalHeight) * 100;
      
      setScrollProgress(Math.min(percentage, 100));
      setIsVisible(currentProgress > 100);
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  if (!isVisible) return null;

  return (
    <>
      {/* Progress Bar */}
      <div className="fixed top-0 left-0 w-full h-1 bg-underground-dark/50 z-50 backdrop-blur-sm">
        <div 
          className="h-full bg-gradient-to-r from-primary via-accent to-warm-glow transition-all duration-300 ease-out"
          style={{ width: `${scrollProgress}%` }}
        >
          <div className="absolute inset-0 animate-pulse bg-gradient-to-r from-primary/50 to-accent/50"></div>
        </div>
      </div>

      {/* Scroll to Top Button */}
      {scrollProgress > 20 && (
        <div className="fixed bottom-32 right-6 z-40">
          <button
            onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
            className="w-12 h-12 bg-card retro-border console-glow hover:bg-primary hover:text-primary-foreground transition-all duration-300 hover:scale-110 animate-bounce-in group"
            aria-label="Scroll to top"
          >
            <div className="flex items-center justify-center">
              <div className="w-0 h-0 border-l-2 border-r-2 border-b-4 border-transparent border-b-current group-hover:animate-float"></div>
            </div>
            
            {/* Pulse Ring */}
            <div className="absolute inset-0 rounded-sm bg-primary animate-ping opacity-20"></div>
          </button>
        </div>
      )}

      {/* Navigation Dots */}
      <div className="fixed right-4 top-1/2 transform -translate-y-1/2 z-40 space-y-3">
        {['home', 'terminal', 'features', 'characters', 'map', 'gallery', 'reviews', 'newsletter'].map((section, index) => {
          const sectionProgress = (scrollProgress / 100) * 8;
          const isActive = sectionProgress >= index && sectionProgress < index + 1;
          
          return (
            <button
              key={section}
              onClick={() => {
                const element = document.getElementById(section);
                element?.scrollIntoView({ behavior: 'smooth' });
              }}
              className={`
                w-3 h-3 rounded-full transition-all duration-300 retro-border
                ${isActive 
                  ? 'bg-primary console-glow animate-pulse scale-125' 
                  : 'bg-muted hover:bg-secondary hover:scale-110'
                }
              `}
              aria-label={`Navigate to ${section}`}
            >
              {isActive && (
                <div className="absolute inset-0 rounded-full bg-primary animate-ping opacity-30"></div>
              )}
            </button>
          );
        })}
      </div>
    </>
  );
};

export default ScrollIndicator;