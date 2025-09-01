import { useEffect, useRef } from "react";

const EnhancedEffects = () => {
  const mouseRef = useRef({ x: 0, y: 0 });
  const trailRef = useRef<Array<{ x: number; y: number; id: number }>>([]);

  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      mouseRef.current = { x: e.clientX, y: e.clientY };
      
      // Add to trail
      const newTrailPoint = { 
        x: e.clientX, 
        y: e.clientY, 
        id: Date.now() + Math.random() 
      };
      
      trailRef.current.push(newTrailPoint);
      
      // Limit trail length
      if (trailRef.current.length > 10) {
        trailRef.current = trailRef.current.slice(-10);
      }
    };

    const handleMouseClick = (e: MouseEvent) => {
      createClickEffect(e.clientX, e.clientY);
    };

    const createClickEffect = (x: number, y: number) => {
      const effect = document.createElement('div');
      effect.className = 'click-effect';
      effect.style.cssText = `
        position: fixed;
        left: ${x - 10}px;
        top: ${y - 10}px;
        width: 20px;
        height: 20px;
        background: hsl(var(--primary));
        border: 2px solid hsl(var(--accent));
        border-radius: 50%;
        pointer-events: none;
        z-index: 9999;
        animation: clickPulse 0.5s ease-out forwards;
        box-shadow: 0 0 10px hsl(var(--primary) / 0.6);
      `;
      
      document.body.appendChild(effect);
      
      setTimeout(() => {
        effect.remove();
      }, 500);
    };

    // Add CSS for click effect animation
    const style = document.createElement('style');
    style.textContent = `
      @keyframes clickPulse {
        0% {
          transform: scale(0.5);
          opacity: 1;
        }
        100% {
          transform: scale(3);
          opacity: 0;
        }
      }
      
      @keyframes mouseTrail {
        0% {
          opacity: 1;
          transform: scale(1);
        }
        100% {
          opacity: 0;
          transform: scale(0.5);
        }
      }
      
      .mouse-trail-particle {
        position: fixed;
        width: 4px;
        height: 4px;
        background: hsl(var(--accent));
        border-radius: 50%;
        pointer-events: none;
        z-index: 9998;
        animation: mouseTrail 0.8s ease-out forwards;
        box-shadow: 0 0 6px hsl(var(--accent) / 0.8);
      }
      
      /* Custom scrollbar */
      ::-webkit-scrollbar {
        width: 12px;
      }
      
      ::-webkit-scrollbar-track {
        background: hsl(var(--background));
        border: 1px solid hsl(var(--border));
      }
      
      ::-webkit-scrollbar-thumb {
        background: linear-gradient(180deg, hsl(var(--primary)), hsl(var(--accent)));
        border-radius: 0;
        border: 1px solid hsl(var(--border));
      }
      
      ::-webkit-scrollbar-thumb:hover {
        background: linear-gradient(180deg, hsl(var(--accent)), hsl(var(--primary)));
        box-shadow: 0 0 8px hsl(var(--primary) / 0.5);
      }
      
      /* Selection styling */
      ::selection {
        background: hsl(var(--primary) / 0.3);
        color: hsl(var(--primary-foreground));
        text-shadow: 0 0 8px hsl(var(--primary) / 0.8);
      }
      
      ::-moz-selection {
        background: hsl(var(--primary) / 0.3);
        color: hsl(var(--primary-foreground));
        text-shadow: 0 0 8px hsl(var(--primary) / 0.8);
      }
    `;
    document.head.appendChild(style);

    window.addEventListener('mousemove', handleMouseMove);
    window.addEventListener('click', handleMouseClick);

    return () => {
      window.removeEventListener('mousemove', handleMouseMove);
      window.removeEventListener('click', handleMouseClick);
      document.head.removeChild(style);
    };
  }, []);

  return (
    <>
      {/* Ambient Lighting Effects */}
      <div className="fixed inset-0 pointer-events-none z-0">
        {/* Dynamic Gradient Orbs */}
        <div 
          className="absolute w-96 h-96 bg-gradient-radial from-primary/5 to-transparent rounded-full blur-3xl animate-float-delayed"
          style={{ 
            left: '5%', 
            top: '10%',
            animation: 'float-delayed 12s ease-in-out infinite' 
          }}
        />
        <div 
          className="absolute w-72 h-72 bg-gradient-radial from-accent/5 to-transparent rounded-full blur-3xl animate-float"
          style={{ 
            right: '10%', 
            top: '30%',
            animation: 'float 8s ease-in-out infinite reverse' 
          }}
        />
        <div 
          className="absolute w-48 h-48 bg-gradient-radial from-warm-glow/5 to-transparent rounded-full blur-3xl animate-float-delayed"
          style={{ 
            left: '60%', 
            bottom: '20%',
            animation: 'float-delayed 15s ease-in-out infinite' 
          }}
        />
        
        {/* Floating Digital Elements */}
        {Array.from({ length: 15 }).map((_, i) => (
          <div
            key={`digital-${i}`}
            className="absolute text-primary/20 font-pixel text-xs animate-matrix-digital"
            style={{
              left: `${Math.random() * 100}%`,
              top: `${Math.random() * 100}%`,
              animationDelay: `${Math.random() * 8}s`,
              animationDuration: `${5 + Math.random() * 5}s`
            }}
          >
            {Math.random() > 0.5 ? '01' : '10'}
          </div>
        ))}
      </div>

      {/* Corner Decorations */}
      <div className="fixed top-4 left-4 w-8 h-8 border-l-2 border-t-2 border-primary/30 pointer-events-none z-40 animate-pulse"></div>
      <div className="fixed top-4 right-4 w-8 h-8 border-r-2 border-t-2 border-primary/30 pointer-events-none z-40 animate-pulse"></div>
      <div className="fixed bottom-4 left-4 w-8 h-8 border-l-2 border-b-2 border-primary/30 pointer-events-none z-40 animate-pulse"></div>
      <div className="fixed bottom-4 right-4 w-8 h-8 border-r-2 border-b-2 border-primary/30 pointer-events-none z-40 animate-pulse"></div>
      
      {/* Cyber Grid Overlay */}
      <div className="fixed inset-0 pointer-events-none z-0 opacity-5">
        <div 
          className="w-full h-full"
          style={{
            backgroundImage: `
              linear-gradient(hsl(var(--primary)) 1px, transparent 1px),
              linear-gradient(90deg, hsl(var(--primary)) 1px, transparent 1px)
            `,
            backgroundSize: '50px 50px'
          }}
        />
      </div>
    </>
  );
};

export default EnhancedEffects;