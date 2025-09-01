import { Button } from "@/components/ui/button";

const GlitchFooter = () => {
  return (
    <footer className="relative bg-underground-dark border-t border-border overflow-hidden">
      {/* Glitch Background Effects */}
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute top-0 left-0 w-full h-px bg-console-red animate-glitch opacity-50"></div>
        <div className="absolute bottom-0 right-0 w-full h-px bg-neon-green animate-glitch opacity-30" style={{ animationDelay: '0.5s' }}></div>
      </div>

      <div className="container mx-auto px-4 py-12">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {/* Brand Section */}
          <div className="space-y-4">
            <div className="flex items-center space-x-2">
              <div className="w-6 h-6 bg-primary animate-blink retro-border"></div>
              <h3 className="font-pixel text-lg text-primary animate-blink">
                EASTWARD
              </h3>
            </div>
            <p className="font-retro text-sm text-muted-foreground leading-relaxed">
              Journey through the pixel-perfect underground world. Every pixel tells a story.
            </p>
            
            {/* Pixel Art Console */}
            <div className="retro-border bg-card p-3 w-fit">
            <div className="font-pixel text-xs text-neon-green">
              &gt; SYSTEM_STATUS: <span className="text-primary animate-blink">ONLINE</span>
            </div>
            </div>
          </div>

          {/* Links Section */}
          <div className="space-y-4">
            <h4 className="font-pixel text-accent text-sm">NAVIGATION</h4>
            <nav className="space-y-2">
              {['HOME', 'CHARACTERS', 'JOURNEY', 'GALLERY'].map((link) => (
                <a
                  key={link}
                  href={`#${link.toLowerCase()}`}
                  className="block font-retro text-sm text-foreground hover:text-primary transition-colors hover:animate-glitch"
                >
                  {link}
                </a>
              ))}
            </nav>
          </div>

          {/* Connect Section */}
          <div className="space-y-4">
            <h4 className="font-pixel text-accent text-sm">CONNECT</h4>
            <div className="space-y-3">
              <Button variant="ghost-retro" size="sm" className="w-full justify-start">
                <span className="font-retro text-xs">DISCORD CHANNEL</span>
              </Button>
              <Button variant="ghost-retro" size="sm" className="w-full justify-start">
                <span className="font-retro text-xs">STEAM COMMUNITY</span>
              </Button>
              <Button variant="ghost-retro" size="sm" className="w-full justify-start">
                <span className="font-retro text-xs">DEVELOPER BLOG</span>
              </Button>
            </div>
          </div>
        </div>

        {/* Bottom Section */}
        <div className="border-t border-border mt-8 pt-8">
          <div className="flex flex-col md:flex-row justify-between items-center space-y-4 md:space-y-0">
            <div className="font-retro text-xs text-muted-foreground">
              © 2024 EASTWARD JOURNEY. ALL PIXELS RESERVED.
            </div>
            
            {/* Retro Terminal */}
            <div className="retro-border bg-card p-2">
              <div className="font-pixel text-xs text-foreground">
                <span className="text-neon-green animate-blink">█</span>
                <span className="text-primary"> READY</span>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Ambient Glitch Lines */}
      <div className="absolute inset-0 pointer-events-none overflow-hidden">
        {Array.from({ length: 5 }).map((_, i) => (
          <div
            key={i}
            className="absolute w-full h-px bg-console-red animate-glitch opacity-20"
            style={{
              top: `${20 + i * 15}%`,
              animationDelay: `${i * 0.3}s`,
              animationDuration: '2s'
            }}
          ></div>
        ))}
      </div>
    </footer>
  );
};

export default GlitchFooter;