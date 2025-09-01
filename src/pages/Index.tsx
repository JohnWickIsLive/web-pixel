import { useState, useEffect } from "react";
import RetroHeader from "@/components/RetroHeader";
import HeroSection from "@/components/HeroSection";
import InteractiveTerminal from "@/components/InteractiveTerminal";
import GameplayFeatures from "@/components/GameplayFeatures";
import CharacterGallery from "@/components/CharacterGallery";
import WorldMap from "@/components/WorldMap";
import ScreenshotGallery from "@/components/ScreenshotGallery";
import ReviewsSection from "@/components/ReviewsSection";
import NewsletterSignup from "@/components/NewsletterSignup";
import GlitchFooter from "@/components/GlitchFooter";
import LoadingScreen from "@/components/LoadingScreen";
import ParallaxBackground from "@/components/ParallaxBackground";
import FloatingWhatsApp from "@/components/FloatingWhatsApp";
import ChatBot from "@/components/ChatBot";
import ScrollIndicator from "@/components/ScrollIndicator";
import EnhancedEffects from "@/components/EnhancedEffects";

const Index = () => {
  const [isLoading, setIsLoading] = useState(true);
  const [hasLoaded, setHasLoaded] = useState(false);

  const handleLoadingComplete = () => {
    setIsLoading(false);
    setTimeout(() => setHasLoaded(true), 300);
  };

  useEffect(() => {
    // Preload critical images
    const imageUrls = [
      "/src/assets/underground-bg.jpg",
      "/src/assets/character-1.jpg",
      "/src/assets/world-map.jpg"
    ];
    
    Promise.all(imageUrls.map(url => {
      return new Promise((resolve) => {
        const img = new Image();
        img.onload = resolve;
        img.onerror = resolve;
        img.src = url;
      });
    }));
  }, []);

  if (isLoading) {
    return <LoadingScreen onComplete={handleLoadingComplete} />;
  }

  return (
    <div className="min-h-screen bg-background text-foreground relative overflow-x-hidden">
      <EnhancedEffects />
      <ParallaxBackground />
      
      <RetroHeader />
      {/* Main Content with header spacing */}
      <div className={`${hasLoaded ? 'animate-fade-in' : 'opacity-0'} relative z-10 pt-16 sm:pt-20`}>

        <main className="space-y-0">
          <section id="home">
            <HeroSection />
          </section>
          <section id="terminal" className="scroll-mt-20">
            <InteractiveTerminal />
          </section>
          <section id="features" className="scroll-mt-20">
            <GameplayFeatures />
          </section>
          <section id="characters" className="scroll-mt-20">
            <CharacterGallery />
          </section>
          <section id="map" className="scroll-mt-20">
            <WorldMap />
          </section>
          <section id="gallery" className="scroll-mt-20">
            <ScreenshotGallery />
          </section>
          <section id="reviews" className="scroll-mt-20">
            <ReviewsSection />
          </section>
          <section id="newsletter" className="scroll-mt-20">
            <NewsletterSignup />
          </section>
        </main>
        <GlitchFooter />
      </div>

      {/* Floating Elements */}
      <ScrollIndicator />
      <FloatingWhatsApp />
      <ChatBot />
    </div>
  );
};

export default Index;