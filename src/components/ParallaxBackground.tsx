import { useEffect, useState } from "react";

const ParallaxBackground = () => {
  const [scrollY, setScrollY] = useState(0);

  useEffect(() => {
    const handleScroll = () => setScrollY(window.scrollY);
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <div className="fixed inset-0 pointer-events-none z-0">
      {/* Layer 1 - Slowest moving stars */}
      <div 
        className="absolute inset-0 opacity-20"
        style={{ transform: `translateY(${scrollY * 0.1}px)` }}
      >
        {Array.from({ length: 50 }).map((_, i) => (
          <div
            key={`star-1-${i}`}
            className="absolute w-1 h-1 bg-warm-glow rounded-full animate-blink"
            style={{
              left: `${Math.random() * 100}%`,
              top: `${Math.random() * 200}%`,
              animationDelay: `${Math.random() * 5}s`,
              animationDuration: `${3 + Math.random() * 4}s`
            }}
          />
        ))}
      </div>

      {/* Layer 2 - Medium speed particles */}
      <div 
        className="absolute inset-0 opacity-30"
        style={{ transform: `translateY(${scrollY * 0.2}px)` }}
      >
        {Array.from({ length: 30 }).map((_, i) => (
          <div
            key={`particle-2-${i}`}
            className="absolute w-2 h-2 bg-accent rounded-full animate-pulse"
            style={{
              left: `${Math.random() * 100}%`,
              top: `${Math.random() * 150}%`,
              animationDelay: `${Math.random() * 3}s`,
              animationDuration: `${2 + Math.random() * 2}s`
            }}
          />
        ))}
      </div>

      {/* Layer 3 - Fast moving elements */}
      <div 
        className="absolute inset-0 opacity-40"
        style={{ transform: `translateY(${scrollY * 0.5}px)` }}
      >
        {Array.from({ length: 20 }).map((_, i) => (
          <div
            key={`fast-${i}`}
            className="absolute w-3 h-px bg-primary animate-float"
            style={{
              left: `${Math.random() * 100}%`,
              top: `${Math.random() * 120}%`,
              transform: `rotate(${Math.random() * 360}deg)`,
              animationDelay: `${Math.random() * 2}s`,
              animationDuration: `${1 + Math.random() * 2}s`
            }}
          />
        ))}
      </div>

      {/* Ambient Glow Effects */}
      <div 
        className="absolute inset-0"
        style={{ transform: `translateY(${scrollY * 0.3}px)` }}
      >
        <div 
          className="absolute w-96 h-96 bg-gradient-radial from-primary/10 to-transparent rounded-full blur-3xl"
          style={{ 
            left: '10%', 
            top: '20%',
            animation: 'float 8s ease-in-out infinite' 
          }}
        />
        <div 
          className="absolute w-72 h-72 bg-gradient-radial from-accent/10 to-transparent rounded-full blur-3xl"
          style={{ 
            right: '15%', 
            top: '60%',
            animation: 'float 6s ease-in-out infinite reverse' 
          }}
        />
        <div 
          className="absolute w-48 h-48 bg-gradient-radial from-warm-glow/10 to-transparent rounded-full blur-3xl"
          style={{ 
            left: '70%', 
            top: '30%',
            animation: 'float 10s ease-in-out infinite' 
          }}
        />
      </div>

      {/* Scanline Effects */}
      <div className="absolute inset-0 overflow-hidden">
        <div className="absolute w-full h-px bg-gradient-to-r from-transparent via-accent/30 to-transparent animate-scanline"></div>
        <div 
          className="absolute w-full h-px bg-gradient-to-r from-transparent via-primary/20 to-transparent animate-scanline"
          style={{ animationDelay: '2s', animationDuration: '4s' }}
        ></div>
        <div 
          className="absolute w-full h-px bg-gradient-to-r from-transparent via-warm-glow/20 to-transparent animate-scanline"
          style={{ animationDelay: '3s', animationDuration: '5s' }}
        ></div>
      </div>
    </div>
  );
};

export default ParallaxBackground;