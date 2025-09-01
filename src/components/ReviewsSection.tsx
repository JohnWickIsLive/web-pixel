import { Card, CardContent } from "@/components/ui/card";
import { useState, useEffect } from "react";

interface Review {
  id: number;
  user: string;
  rating: number;
  comment: string;
  platform: string;
  verified: boolean;
}

const reviews: Review[] = [
  {
    id: 1,
    user: "PixelExplorer_42",
    rating: 5,
    comment: "This game perfectly captures that nostalgic underground atmosphere. The pixel art is absolutely stunning!",
    platform: "Steam",
    verified: true
  },
  {
    id: 2,
    user: "RetroGamer_88",
    rating: 5,
    comment: "Amazing attention to detail in every frame. The railway system feels so immersive and alive.",
    platform: "Epic",
    verified: true
  },
  {
    id: 3,
    user: "UndergroundFan",
    rating: 4,
    comment: "Beautiful art style and compelling story. Can't wait to explore more of this mysterious world.",
    platform: "GOG",
    verified: false
  },
  {
    id: 4,
    user: "AdventureSeeker",
    rating: 5,
    comment: "The terminal interface is genius! Makes me feel like I'm really accessing an underground network.",
    platform: "Steam",
    verified: true
  }
];

const ReviewsSection = () => {
  const [currentReview, setCurrentReview] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentReview((prev) => (prev + 1) % reviews.length);
    }, 5000);

    return () => clearInterval(interval);
  }, []);

  const getStars = (rating: number) => {
    return Array.from({ length: 5 }).map((_, i) => (
      <span 
        key={i} 
        className={`font-pixel text-sm ${i < rating ? 'text-warm-glow animate-blink' : 'text-muted'}`}
        style={{ animationDelay: `${i * 0.1}s` }}
      >
        ★
      </span>
    ));
  };

  return (
    <section className="py-20 px-4 bg-muted/20 relative overflow-hidden">
      {/* Background Grid Effect */}
      <div className="absolute inset-0 opacity-10 pointer-events-none">
        <div 
          className="w-full h-full"
          style={{
            backgroundImage: `
              linear-gradient(hsl(var(--border)) 1px, transparent 1px),
              linear-gradient(90deg, hsl(var(--border)) 1px, transparent 1px)
            `,
            backgroundSize: '20px 20px'
          }}
        />
      </div>

      <div className="container mx-auto relative z-10">
        <div className="text-center mb-16">
          <h2 className="font-pixel text-3xl md:text-5xl text-primary mb-4 animate-blink">
            TRAVELER REVIEWS
          </h2>
          <p className="font-retro text-lg text-muted-foreground max-w-2xl mx-auto">
            Hear from fellow underground explorers about their journey
          </p>
        </div>

        <div className="max-w-4xl mx-auto">
          {/* Main Review Display */}
          <Card className="retro-border bg-card console-glow mb-8 overflow-hidden">
            <CardContent className="p-0">
              {/* Review Header */}
              <div className="bg-secondary p-4 border-b border-border">
                <div className="flex items-center justify-between">
                  <div className="flex items-center space-x-3">
                    <div className="w-8 h-8 bg-primary retro-border animate-blink flex items-center justify-center">
                      <span className="font-pixel text-primary-foreground text-xs">
                        {reviews[currentReview].user[0].toUpperCase()}
                      </span>
                    </div>
                    <div>
                      <div className="font-pixel text-sm text-secondary-foreground">
                        {reviews[currentReview].user}
                      </div>
                      <div className="flex items-center space-x-2">
                        <div className="flex">
                          {getStars(reviews[currentReview].rating)}
                        </div>
                        <span className="font-retro text-xs text-muted-foreground">
                          via {reviews[currentReview].platform}
                        </span>
                        {reviews[currentReview].verified && (
                          <span className="px-2 py-0.5 bg-neon-green text-background font-pixel text-xs retro-border">
                            VERIFIED
                          </span>
                        )}
                      </div>
                    </div>
                  </div>

                  {/* Review Counter */}
                  <div className="font-pixel text-xs text-muted-foreground">
                    {(currentReview + 1).toString().padStart(2, '0')}/{reviews.length.toString().padStart(2, '0')}
                  </div>
                </div>
              </div>

              {/* Review Content */}
              <div className="p-8">
                <blockquote className="font-retro text-lg text-foreground leading-relaxed">
                  "{reviews[currentReview].comment}"
                </blockquote>
              </div>

              {/* Terminal Footer */}
              <div className="bg-underground-dark p-4 border-t border-border">
                <div className="font-pixel text-xs text-muted-foreground">
                  <span className="text-neon-green animate-blink">&gt;</span> REVIEW_AUTHENTICATED 
                  <span className="text-accent animate-blink ml-2">█</span>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Review Navigation */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-8">
            {reviews.map((review, index) => (
              <button
                key={review.id}
                onClick={() => setCurrentReview(index)}
                className={`retro-border p-3 transition-all duration-300 hover:console-glow ${
                  currentReview === index 
                    ? 'bg-primary text-primary-foreground' 
                    : 'bg-card text-card-foreground hover:bg-secondary'
                }`}
              >
                <div className="font-pixel text-xs mb-1">{review.user}</div>
                <div className="flex justify-center">
                  {getStars(review.rating)}
                </div>
              </button>
            ))}
          </div>

          {/* Overall Stats */}
          <Card className="retro-border bg-card">
            <CardContent className="p-6">
              <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                <div className="text-center">
                  <div className="font-pixel text-3xl text-primary mb-2 animate-blink">4.8</div>
                  <div className="flex justify-center mb-2">
                    {getStars(5)}
                  </div>
                  <div className="font-retro text-sm text-muted-foreground">AVERAGE RATING</div>
                </div>

                <div className="text-center">
                  <div className="font-pixel text-3xl text-accent mb-2">1.2K+</div>
                  <div className="font-retro text-sm text-muted-foreground mb-2">TOTAL REVIEWS</div>
                  <div className="font-pixel text-xs text-neon-green animate-blink">
                    98% POSITIVE
                  </div>
                </div>

                <div className="text-center">
                  <div className="font-pixel text-3xl text-warm-glow mb-2 animate-blink">24/7</div>
                  <div className="font-retro text-sm text-muted-foreground mb-2">COMMUNITY SUPPORT</div>
                  <div className="font-pixel text-xs text-console-red">
                    UNDERGROUND NETWORK
                  </div>
                </div>
              </div>

              {/* Progress Bars */}
              <div className="mt-6 space-y-2">
                {[
                  { stars: 5, percentage: 85 },
                  { stars: 4, percentage: 12 },
                  { stars: 3, percentage: 2 },
                  { stars: 2, percentage: 1 },
                  { stars: 1, percentage: 0 }
                ].map((item, index) => (
                  <div key={index} className="flex items-center space-x-3">
                    <div className="flex w-16">
                      {getStars(item.stars)}
                    </div>
                    <div className="flex-1 h-2 bg-muted retro-border">
                      <div 
                        className="h-full bg-primary transition-all duration-1000 ease-out"
                        style={{ 
                          width: `${item.percentage}%`,
                          animation: `loading-bar 2s ease-out ${index * 0.2}s both`
                        }}
                      />
                    </div>
                    <div className="font-pixel text-xs text-muted-foreground w-10 text-right">
                      {item.percentage}%
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </section>
  );
};

export default ReviewsSection;