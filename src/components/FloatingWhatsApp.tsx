import { useState } from "react";
import { Button } from "@/components/ui/button";
import { MessageCircle, X } from "lucide-react";

const FloatingWhatsApp = () => {
  const [isHovered, setIsHovered] = useState(false);
  const [showTooltip, setShowTooltip] = useState(false);

  const handleClick = () => {
    const message = "¡Hola! Me interesa el juego Eastward 🎮";
    const phoneNumber = "1234567890"; // Cambiar por el número real
    const whatsappUrl = `https://wa.me/${phoneNumber}?text=${encodeURIComponent(message)}`;
    window.open(whatsappUrl, "_blank");
  };

  return (
    <>
      {/* Floating WhatsApp Button */}
      <div className="fixed bottom-4 sm:bottom-6 right-4 sm:right-6 z-50">
        <div className="relative">
          {/* Tooltip */}
          {showTooltip && (
            <div className="absolute bottom-full right-0 mb-3 px-4 py-2 bg-card retro-border text-foreground font-retro text-sm whitespace-nowrap animate-fade-in console-glow">
              ¡Chatea con nosotros!
              <div className="absolute top-full right-4 w-0 h-0 border-l-4 border-r-4 border-t-4 border-transparent border-t-border"></div>
            </div>
          )}
          
          {/* Button */}
          <Button
            onClick={handleClick}
            onMouseEnter={() => {
              setIsHovered(true);
              setShowTooltip(true);
            }}
            onMouseLeave={() => {
              setIsHovered(false);
              setShowTooltip(false);
            }}
            className={`
              relative w-12 h-12 sm:w-16 sm:h-16 rounded-full bg-neon-green hover:bg-neon-green/90 
              text-underground-dark shadow-lg hover:shadow-xl
              transition-all duration-300 transform hover:scale-110
              retro-border console-glow
            `}
            size="icon"
          >
            
            {/* WhatsApp Icon */}
            <MessageCircle className="w-6 h-6 sm:w-8 sm:h-8" />
            
            {/* Notification Badge */}
            <div className="absolute -top-1 -right-1 w-5 h-5 bg-console-red rounded-full flex items-center justify-center">
              <span className="text-xs font-pixel text-foreground">1</span>
            </div>
          </Button>
          
        </div>
      </div>
    </>
  );
};

export default FloatingWhatsApp;