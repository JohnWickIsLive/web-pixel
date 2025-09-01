import { useState } from "react";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import screenshot1 from "@/assets/screenshot-1.jpg";
import screenshot2 from "@/assets/screenshot-2.jpg";
import screenshot3 from "@/assets/screenshot-3.jpg";

interface Screenshot {
  id: number;
  title: string;
  description: string;
  category: string;
  image: string;
}

const screenshots: Screenshot[] = [
  {
    id: 1,
    title: "UNDERGROUND COMBAT",
    description: "Face dangerous creatures in the depths of forgotten tunnels",
    category: "Combat",
    image: screenshot1
  },
  {
    id: 2,
    title: "PEACEFUL SETTLEMENT",
    description: "Discover thriving communities hidden beneath the surface",
    category: "Exploration",
    image: screenshot2
  },
  {
    id: 3,
    title: "ANCIENT RUINS",
    description: "Uncover the mysteries of a lost civilization",
    category: "Mystery",
    image: screenshot3
  }
];

const categories = ["All", "Combat", "Exploration", "Mystery"];

const ScreenshotGallery = () => {
  const [selectedCategory, setSelectedCategory] = useState("All");
  const [selectedImage, setSelectedImage] = useState<Screenshot | null>(null);

  const filteredScreenshots = selectedCategory === "All" 
    ? screenshots 
    : screenshots.filter(s => s.category === selectedCategory);

  return (
    <section className="py-20 px-4 bg-card/20">
      <div className="container mx-auto">
        <div className="text-center mb-16">
          <h2 className="font-pixel text-3xl md:text-5xl text-primary mb-4 animate-blink">
            GAME GALLERY
          </h2>
          <p className="font-retro text-lg text-muted-foreground max-w-2xl mx-auto">
            Experience the pixel-perfect world of underground adventures
          </p>
        </div>

        {/* Category Filter */}
        <div className="flex flex-wrap justify-center gap-2 mb-12">
          {categories.map((category) => (
            <Button
              key={category}
              variant={selectedCategory === category ? "console" : "ghost-retro"}
              size="sm"
              onClick={() => setSelectedCategory(category)}
              className="font-pixel text-xs"
            >
              {category.toUpperCase()}
            </Button>
          ))}
        </div>

        {/* Screenshot Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-12">
          {filteredScreenshots.map((screenshot, index) => (
            <Card 
              key={screenshot.id}
              className="retro-border bg-card hover:console-glow transition-all duration-500 group cursor-pointer overflow-hidden"
              onClick={() => setSelectedImage(screenshot)}
            >
              <CardContent className="p-0">
                <div className="relative overflow-hidden">
                  <img
                    src={screenshot.image}
                    alt={screenshot.title}
                    className="w-full aspect-video object-cover pixel-perfect group-hover:scale-110 transition-transform duration-700"
                  />
                  
                  {/* Hover Overlay */}
                  <div className="absolute inset-0 bg-primary/80 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center">
                    <div className="text-center text-primary-foreground">
                      <div className="font-pixel text-sm animate-blink">VIEW FULL</div>
                      <div className="font-retro text-xs mt-1">CLICK TO EXPAND</div>
                    </div>
                  </div>

                  {/* Category Badge */}
                  <div className="absolute top-2 right-2 px-2 py-1 retro-border bg-secondary/90 backdrop-blur-sm">
                    <span className="font-pixel text-xs text-secondary-foreground">
                      {screenshot.category.toUpperCase()}
                    </span>
                  </div>

                  {/* Scanline Effect */}
                  <div className="absolute inset-0 pointer-events-none opacity-20">
                    <div 
                      className="h-px bg-accent animate-scanline"
                      style={{ animationDelay: `${index * 0.5}s` }}
                    ></div>
                  </div>
                </div>

                <div className="p-4">
                  <h3 className="font-pixel text-sm text-primary mb-2 animate-blink">
                    {screenshot.title}
                  </h3>
                  <p className="font-retro text-xs text-muted-foreground leading-relaxed">
                    {screenshot.description}
                  </p>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>

        {/* Lightbox Modal */}
        {selectedImage && (
          <div 
            className="fixed inset-0 bg-background/95 backdrop-blur-sm z-50 flex items-center justify-center p-4"
            onClick={() => setSelectedImage(null)}
          >
            <Card className="retro-border bg-card max-w-4xl w-full console-glow animate-console-boot">
              <CardContent className="p-0">
                <div className="relative">
                  <img
                    src={selectedImage.image}
                    alt={selectedImage.title}
                    className="w-full max-h-[70vh] object-contain pixel-perfect"
                  />
                  
                  {/* Close Button */}
                  <Button
                    variant="console"
                    size="sm"
                    onClick={(e) => {
                      e.stopPropagation();
                      setSelectedImage(null);
                    }}
                    className="absolute top-4 right-4 font-pixel"
                  >
                    CLOSE
                  </Button>
                </div>

                <div className="p-6">
                  <div className="flex items-center justify-between mb-4">
                    <h3 className="font-pixel text-xl text-primary animate-blink">
                      {selectedImage.title}
                    </h3>
                    <div className="px-3 py-1 retro-border bg-secondary">
                      <span className="font-pixel text-xs text-secondary-foreground">
                        {selectedImage.category.toUpperCase()}
                      </span>
                    </div>
                  </div>
                  <p className="font-retro text-foreground leading-relaxed">
                    {selectedImage.description}
                  </p>
                </div>
              </CardContent>
            </Card>
          </div>
        )}

        {/* Gallery Stats */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 max-w-2xl mx-auto">
          {[
            { label: 'SCREENSHOTS', value: screenshots.length.toString(), color: 'text-primary' },
            { label: 'CATEGORIES', value: (categories.length - 1).toString(), color: 'text-accent' },
            { label: 'PIXELS', value: '1M+', color: 'text-neon-green' },
            { label: 'DETAILS', value: '∞', color: 'text-console-red animate-blink' }
          ].map((stat, index) => (
            <div key={index} className="retro-border bg-card p-3 text-center">
              <div className={`font-pixel text-lg mb-1 ${stat.color}`}>
                {stat.value}
              </div>
              <div className="font-retro text-xs text-muted-foreground">
                {stat.label}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default ScreenshotGallery;