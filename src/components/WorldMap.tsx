import { useState } from "react";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import worldMap from "@/assets/world-map.jpg";

interface Location {
  id: number;
  name: string;
  status: 'explored' | 'available' | 'locked';
  description: string;
  x: number;
  y: number;
}

const locations: Location[] = [
  {
    id: 1,
    name: "CENTRAL STATION",
    status: 'explored',
    description: "The heart of the underground railway network. Your journey begins here.",
    x: 20,
    y: 50
  },
  {
    id: 2,
    name: "ABANDONED MINES",
    status: 'available',
    description: "Dark tunnels filled with forgotten treasures and ancient dangers.",
    x: 60,
    y: 30
  },
  {
    id: 3,
    name: "CRYSTAL CAVES",
    status: 'available',
    description: "Mystical caverns where strange energies flow through glowing crystals.",
    x: 45,
    y: 70
  },
  {
    id: 4,
    name: "THE DEPTHS",
    status: 'locked',
    description: "The deepest part of the underground. What secrets lie buried here?",
    x: 80,
    y: 60
  }
];

const WorldMap = () => {
  const [selectedLocation, setSelectedLocation] = useState<Location | null>(locations[0]);

  return (
    <section className="py-20 px-4 bg-background">
      <div className="container mx-auto">
        <div className="text-center mb-16">
          <h2 className="font-pixel text-3xl md:text-5xl text-primary mb-4 animate-blink">
            UNDERGROUND MAP
          </h2>
          <p className="font-retro text-lg text-muted-foreground max-w-2xl mx-auto">
            Navigate through the vast underground railway network
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 max-w-6xl mx-auto">
          {/* Interactive Map */}
          <Card className="retro-border bg-card console-glow overflow-hidden">
            <CardContent className="p-0 relative">
              <div className="relative aspect-[4/3] overflow-hidden">
                <img
                  src={worldMap}
                  alt="Underground World Map"
                  className="w-full h-full object-cover pixel-perfect"
                />
                
                {/* Location Markers */}
                {locations.map((location) => (
                  <button
                    key={location.id}
                    onClick={() => setSelectedLocation(location)}
                    className={`absolute w-6 h-6 retro-border transition-all duration-300 hover:scale-125 ${
                      location.status === 'explored' ? 'bg-neon-green animate-blink' :
                      location.status === 'available' ? 'bg-primary' :
                      'bg-muted opacity-50'
                    } ${selectedLocation?.id === location.id ? 'ring-2 ring-accent scale-125' : ''}`}
                    style={{
                      left: `${location.x}%`,
                      top: `${location.y}%`,
                      transform: 'translate(-50%, -50%)'
                    }}
                    disabled={location.status === 'locked'}
                  >
                    <span className="sr-only">{location.name}</span>
                  </button>
                ))}

                {/* Scanline Effect */}
                <div className="absolute inset-0 pointer-events-none">
                  <div className="h-px bg-accent animate-scanline opacity-20"></div>
                </div>
              </div>

              {/* Map Controls */}
              <div className="absolute top-4 right-4 space-y-2">
                <div className="retro-border bg-card/80 p-2 backdrop-blur-sm">
                  <div className="font-pixel text-xs text-foreground space-y-1">
                    <div className="flex items-center space-x-2">
                      <div className="w-3 h-3 bg-neon-green retro-border animate-blink"></div>
                      <span>EXPLORED</span>
                    </div>
                    <div className="flex items-center space-x-2">
                      <div className="w-3 h-3 bg-primary retro-border"></div>
                      <span>AVAILABLE</span>
                    </div>
                    <div className="flex items-center space-x-2">
                      <div className="w-3 h-3 bg-muted retro-border opacity-50"></div>
                      <span>LOCKED</span>
                    </div>
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Location Details */}
          <div className="space-y-6">
            {selectedLocation && (
              <Card className="retro-border bg-card console-glow">
                <CardContent className="p-6">
                  <div className="space-y-4">
                    <div className="flex items-center justify-between">
                      <h3 className="font-pixel text-xl text-primary animate-blink">
                        {selectedLocation.name}
                      </h3>
                      <div className={`px-3 py-1 retro-border text-xs font-pixel ${
                        selectedLocation.status === 'explored' ? 'bg-neon-green text-background' :
                        selectedLocation.status === 'available' ? 'bg-primary text-primary-foreground' :
                        'bg-muted text-muted-foreground'
                      }`}>
                        {selectedLocation.status.toUpperCase()}
                      </div>
                    </div>

                    <p className="font-retro text-foreground leading-relaxed">
                      {selectedLocation.description}
                    </p>

                    {/* Location Stats */}
                    <div className="grid grid-cols-3 gap-4 pt-4 border-t border-border">
                      <div className="text-center">
                        <div className="font-pixel text-lg text-accent">
                          {selectedLocation.status === 'explored' ? '100%' : 
                           selectedLocation.status === 'available' ? '0%' : '???'}
                        </div>
                        <div className="font-retro text-xs text-muted-foreground">EXPLORED</div>
                      </div>
                      <div className="text-center">
                        <div className="font-pixel text-lg text-neon-green">
                          {selectedLocation.status === 'explored' ? '5' :
                           selectedLocation.status === 'available' ? '?' : '???'}
                        </div>
                        <div className="font-retro text-xs text-muted-foreground">SECRETS</div>
                      </div>
                      <div className="text-center">
                        <div className="font-pixel text-lg text-console-red">
                          {selectedLocation.status === 'explored' ? 'LOW' :
                           selectedLocation.status === 'available' ? 'MED' : '???'}
                        </div>
                        <div className="font-retro text-xs text-muted-foreground">DANGER</div>
                      </div>
                    </div>

                    {/* Action Button */}
                    <div className="pt-4">
                      <Button 
                        variant="console" 
                        className="w-full"
                        disabled={selectedLocation.status === 'locked'}
                      >
                        <span className="font-pixel">
                          {selectedLocation.status === 'explored' ? 'REVISIT LOCATION' :
                           selectedLocation.status === 'available' ? 'TRAVEL HERE' : 'LOCKED'}
                        </span>
                      </Button>
                    </div>
                  </div>
                </CardContent>
              </Card>
            )}

            {/* Quick Travel */}
            <Card className="retro-border bg-card">
              <CardContent className="p-4">
                <h4 className="font-pixel text-accent text-sm mb-3">QUICK TRAVEL</h4>
                <div className="space-y-2">
                  {locations.filter(loc => loc.status === 'explored').map((location) => (
                    <Button
                      key={location.id}
                      variant="ghost-retro"
                      size="sm"
                      onClick={() => setSelectedLocation(location)}
                      className="w-full justify-start font-retro text-xs"
                    >
                      &gt; {location.name}
                    </Button>
                  ))}
                </div>
              </CardContent>
            </Card>
          </div>
        </div>

        {/* Journey Progress */}
        <div className="mt-12 max-w-4xl mx-auto">
          <div className="retro-border bg-card p-6 console-glow">
            <div className="flex items-center justify-between mb-4">
              <h4 className="font-pixel text-accent">JOURNEY PROGRESS</h4>
              <span className="font-pixel text-neon-green text-sm animate-blink">25% COMPLETE</span>
            </div>
            <div className="w-full h-2 bg-muted retro-border">
              <div className="h-full bg-primary transition-all duration-2000 ease-out" style={{ width: '25%' }}></div>
            </div>
            <div className="mt-2 font-retro text-xs text-muted-foreground">
              Continue exploring to unlock new areas and discover the truth beneath...
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default WorldMap;