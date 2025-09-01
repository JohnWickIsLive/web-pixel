import { Button } from "@/components/ui/button";

const RetroHeader = () => {
  return (
    <header className="fixed top-0 left-0 right-0 z-50 bg-background/20 backdrop-blur-md border-b border-primary/20">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-3 sm:py-4">
        <div className="flex items-center justify-between">
          {/* Logo */}
          <div className="flex items-center space-x-2">
            <div className="w-6 h-6 sm:w-8 sm:h-8 bg-primary retro-border"></div>
            <h1 className="font-pixel text-sm sm:text-lg text-primary">
              EASTWARD
            </h1>
          </div>

          {/* Navigation - Hidden on mobile, visible on tablet+ */}
          <nav className="hidden lg:flex items-center space-x-4 xl:space-x-6">
            <a href="#home" className="font-retro text-xs xl:text-sm text-foreground/80 hover:text-primary transition-colors duration-300">
              HOME
            </a>
            <a href="#features" className="font-retro text-xs xl:text-sm text-foreground/80 hover:text-primary transition-colors duration-300">
              FEATURES
            </a>
            <a href="#characters" className="font-retro text-xs xl:text-sm text-foreground/80 hover:text-primary transition-colors duration-300">
              CHARACTERS
            </a>
            <a href="#gallery" className="font-retro text-xs xl:text-sm text-foreground/80 hover:text-primary transition-colors duration-300">
              GALLERY
            </a>
          </nav>

          {/* Mobile Navigation Button */}
          <nav className="lg:hidden">
            <button className="font-retro text-xs text-primary hover:text-primary/80 transition-colors">
              MENU
            </button>
          </nav>

          {/* CTA Button - Responsive sizing */}
          <Button variant="console" size="sm" className="text-xs sm:text-sm px-3 sm:px-4">
            <span className="hidden sm:inline">START GAME</span>
            <span className="sm:hidden">PLAY</span>
          </Button>
        </div>
      </div>
      
    </header>
  );
};

export default RetroHeader;