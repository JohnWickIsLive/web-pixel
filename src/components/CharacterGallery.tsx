import { Card, CardContent } from "@/components/ui/card";
import {
  Carousel,
  CarouselContent,
  CarouselItem,
  CarouselNext,
  CarouselPrevious,
} from "@/components/ui/carousel";
import character1 from "@/assets/character-1.jpg";
import character2 from "@/assets/character-2.jpg";
import character3 from "@/assets/character-3.jpg";

interface Character {
  id: number;
  name: string;
  title: string;
  description: string;
  image: string;
}

const characters: Character[] = [
  {
    id: 1,
    name: "JOHN",
    title: "The Adventurer",
    description: "A brave soul seeking truth beneath the surface. Armed with curiosity and determination.",
    image: character1
  },
  {
    id: 2,
    name: "SAM",
    title: "The Inventor",
    description: "Master of forgotten technologies. His gadgets light the way through the darkest tunnels.",
    image: character2
  },
  {
    id: 3,
    name: "???",
    title: "The Guardian",
    description: "A mysterious figure watching from the shadows. Friend or foe? Only time will tell.",
    image: character3
  }
];

const CharacterGallery = () => {
  return (
    <section className="py-20 px-4 bg-card/50">
      <div className="container mx-auto">
        <div className="text-center mb-16">
          <h2 className="font-pixel text-3xl md:text-5xl text-primary mb-4 animate-blink">
            MEET THE TRAVELERS
          </h2>
          <p className="font-retro text-lg text-muted-foreground max-w-2xl mx-auto">
            Each character brings their own story to the underground journey
          </p>
        </div>

        <Carousel className="w-full max-w-5xl mx-auto">
          <CarouselContent className="-ml-2 md:-ml-4">
            {characters.map((character) => (
              <CarouselItem key={character.id} className="pl-2 md:pl-4 basis-full md:basis-1/2 lg:basis-1/3">
                <Card className="retro-border bg-card hover:console-glow transition-all duration-300 group">
                  <CardContent className="p-6">
                    <div className="aspect-square mb-4 overflow-hidden rounded-sm">
                      <img
                        src={character.image}
                        alt={character.name}
                        className="w-full h-full object-cover pixel-perfect group-hover:animate-glitch transition-all duration-300"
                      />
                    </div>
                    
                    <div className="space-y-3">
                      <h3 className="font-pixel text-xl text-primary animate-blink">
                        {character.name}
                      </h3>
                      <h4 className="font-retro text-accent text-sm">
                        {character.title}
                      </h4>
                      <p className="font-retro text-sm text-muted-foreground leading-relaxed">
                        {character.description}
                      </p>
                    </div>

                    {/* Character Stats */}
                    <div className="mt-4 pt-4 border-t border-border">
                      <div className="flex justify-between items-center text-xs font-retro">
                        <span className="text-neon-green">LVL 1</span>
                        <span className="text-console-red">HP ████████</span>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              </CarouselItem>
            ))}
          </CarouselContent>
          <CarouselPrevious className="retro-border bg-secondary hover:bg-primary hover:text-primary-foreground" />
          <CarouselNext className="retro-border bg-secondary hover:bg-primary hover:text-primary-foreground" />
        </Carousel>

        {/* Pixel Decorations */}
        <div className="flex justify-center mt-12 space-x-2">
          {Array.from({ length: 8 }).map((_, i) => (
            <div
              key={i}
              className="w-2 h-2 bg-primary animate-blink retro-border"
              style={{ animationDelay: `${i * 0.2}s` }}
            ></div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default CharacterGallery;