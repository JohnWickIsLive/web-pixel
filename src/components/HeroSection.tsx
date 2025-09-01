import { Button } from "@/components/ui/button";
import undergroundBg from "@/assets/underground-bg.jpg";

const HeroSection = () => {
  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden">
      {/* Animated Background */}
      <div 
        className="absolute inset-0 bg-cover bg-center bg-no-repeat pixel-perfect animate-float"
        style={{ backgroundImage: `url(${undergroundBg})` }}
      >
        <div className="absolute inset-0 bg-gradient-to-b from-underground-dark/80 via-transparent to-background"></div>
      </div>

      {/* Floating Particles Effect */}
      <div className="absolute inset-0 pointer-events-none">
        {Array.from({ length: 20 }).map((_, i) => (
          <div
            key={i}
            className="absolute w-1 h-1 bg-warm-glow rounded-full animate-float opacity-60"
            style={{
              left: `${Math.random() * 100}%`,
              top: `${Math.random() * 100}%`,
              animationDelay: `${Math.random() * 3}s`,
              animationDuration: `${3 + Math.random() * 2}s`
            }}
          ></div>
        ))}
      </div>

      {/* Main Content */}
      <div className="relative z-10 text-center max-w-4xl mx-auto px-4">
        <div className="animate-console-boot">
          <h1 className="font-pixel text-4xl md:text-6xl lg:text-8xl text-foreground mb-6 text-glow">
            JOURNEY
          </h1>
          <h2 className="font-pixel text-xl md:text-2xl lg:text-4xl text-primary mb-8 animate-blink">
            TO THE UNDERGROUND
          </h2>
        </div>
        
        <p className="font-retro text-lg md:text-xl text-muted-foreground mb-12 max-w-2xl mx-auto leading-relaxed">
          Embark on a pixel-perfect adventure through forgotten railways and abandoned cities. 
          Discover the secrets that lie beneath the surface.
        </p>

        <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
          <Button variant="console" size="lg" className="animate-console-boot">
            <span className="font-pixel">START ADVENTURE</span>
          </Button>
          <Button variant="ghost-retro" size="lg" className="animate-console-boot">
            <span className="font-pixel">WATCH TRAILER</span>
          </Button>
        </div>
      </div>

      {/* Console Glow Overlay */}
      <div className="absolute bottom-0 left-1/2 transform -translate-x-1/2 w-96 h-96 bg-gradient-radial from-primary/20 to-transparent rounded-full blur-3xl pointer-events-none"></div>
    </section>
  );
};

export default HeroSection;