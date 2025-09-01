import { Card, CardContent } from "@/components/ui/card";
import featureIcons from "@/assets/feature-icons.jpg";

interface Feature {
  id: number;
  title: string;
  description: string;
  details: string[];
  iconPosition: string;
}

const features: Feature[] = [
  {
    id: 1,
    title: "COMBAT SYSTEM",
    description: "Master the art of underground combat with unique weapons and abilities.",
    details: ["Real-time combat", "Combo attacks", "Environmental weapons", "Boss battles"],
    iconPosition: "0 0"
  },
  {
    id: 2,
    title: "EXPLORATION",
    description: "Discover hidden passages and secret areas throughout the underground world.",
    details: ["Open-world exploration", "Hidden treasures", "Multiple paths", "Puzzle solving"],
    iconPosition: "-25% 0"
  },
  {
    id: 3,
    title: "CRAFTING",
    description: "Create powerful tools and equipment from salvaged materials.",
    details: ["Weapon crafting", "Upgrade systems", "Resource gathering", "Blueprint discovery"],
    iconPosition: "-50% 0"
  },
  {
    id: 4,
    title: "MAGIC SYSTEM",
    description: "Harness mysterious underground energies to cast powerful spells.",
    details: ["Elemental magic", "Spell combinations", "Energy management", "Ancient artifacts"],
    iconPosition: "-75% 0"
  }
];

const GameplayFeatures = () => {
  return (
    <section className="py-20 px-4 bg-muted/30">
      <div className="container mx-auto">
        <div className="text-center mb-16">
          <h2 className="font-pixel text-3xl md:text-5xl text-primary mb-4 animate-blink">
            GAME FEATURES
          </h2>
          <p className="font-retro text-lg text-muted-foreground max-w-2xl mx-auto">
            Experience the ultimate underground adventure with these core gameplay elements
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-6xl mx-auto">
          {features.map((feature, index) => (
            <Card 
              key={feature.id}
              className="retro-border bg-card hover:console-glow transition-all duration-500 group overflow-hidden"
            >
              <CardContent className="p-8 relative">
                {/* Animated Background Pattern */}
                <div className="absolute inset-0 opacity-10 pointer-events-none">
                  <div className="w-full h-full" style={{
                    backgroundImage: `repeating-linear-gradient(
                      45deg,
                      transparent,
                      transparent 2px,
                      hsl(var(--primary)) 2px,
                      hsl(var(--primary)) 4px
                    )`
                  }}></div>
                </div>

                {/* Feature Icon */}
                <div className="flex items-center space-x-4 mb-6">
                  <div 
                    className="w-16 h-16 retro-border bg-secondary pixel-perfect group-hover:animate-glitch"
                    style={{
                      backgroundImage: `url(${featureIcons})`,
                      backgroundSize: '400% 100%',
                      backgroundPosition: feature.iconPosition
                    }}
                  ></div>
                  <div>
                    <h3 className="font-pixel text-xl text-primary animate-blink">
                      {feature.title}
                    </h3>
                    <div className="flex mt-1">
                      {Array.from({ length: 5 }).map((_, i) => (
                        <div
                          key={i}
                          className="w-2 h-2 mr-1 retro-border"
                          style={{
                            backgroundColor: i < 4 ? 'hsl(var(--neon-green))' : 'hsl(var(--muted))',
                          }}
                        ></div>
                      ))}
                    </div>
                  </div>
                </div>

                {/* Feature Description */}
                <p className="font-retro text-foreground mb-6 leading-relaxed">
                  {feature.description}
                </p>

                {/* Feature Details */}
                <div className="space-y-3">
                  {feature.details.map((detail, detailIndex) => (
                    <div key={detailIndex} className="flex items-center space-x-3">
                      <div 
                        className="w-2 h-2 bg-accent retro-border animate-blink"
                        style={{ animationDelay: `${detailIndex * 0.2}s` }}
                      ></div>
                      <span className="font-retro text-sm text-muted-foreground">
                        {detail}
                      </span>
                    </div>
                  ))}
                </div>

                {/* Progress Bar Effect */}
                <div className="mt-6 pt-4 border-t border-border">
                  <div className="flex justify-between items-center text-xs font-pixel">
                    <span className="text-muted-foreground">FEATURE_LOAD</span>
                    <span className="text-neon-green animate-blink">100%</span>
                  </div>
                  <div className="w-full h-1 bg-muted mt-1 retro-border">
                    <div 
                      className="h-full bg-neon-green transition-all duration-1000 ease-out"
                      style={{ 
                        width: '100%',
                        animation: `loading-bar 2s ease-out ${index * 0.5}s both`
                      }}
                    ></div>
                  </div>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>

        {/* Stats Display */}
        <div className="mt-16 grid grid-cols-2 md:grid-cols-4 gap-4 max-w-4xl mx-auto">
          {[
            { label: 'AREAS', value: '12+', color: 'text-primary' },
            { label: 'QUESTS', value: '50+', color: 'text-accent' },
            { label: 'ITEMS', value: '200+', color: 'text-neon-green' },
            { label: 'SECRETS', value: '???', color: 'text-console-red animate-blink' }
          ].map((stat, index) => (
            <div key={index} className="retro-border bg-card p-4 text-center console-glow">
              <div className={`font-pixel text-2xl mb-2 ${stat.color}`}>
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

export default GameplayFeatures;