import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { useToast } from "@/hooks/use-toast";

const NewsletterSignup = () => {
  const [email, setEmail] = useState("");
  const [isSubscribed, setIsSubscribed] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const { toast } = useToast();

  const handleSubscribe = async (e: React.FormEvent) => {
    e.preventDefault();
    
    if (!email) {
      toast({
        title: "ERROR: EMAIL REQUIRED",
        description: "Please enter a valid email address",
        variant: "destructive"
      });
      return;
    }

    setIsLoading(true);
    
    // Simulate API call
    setTimeout(() => {
      setIsSubscribed(true);
      setIsLoading(false);
      toast({
        title: "SUBSCRIPTION SUCCESSFUL",
        description: "Welcome to the underground network!",
      });
    }, 2000);
  };

  if (isSubscribed) {
    return (
      <section className="py-20 px-4 bg-underground-dark">
        <div className="container mx-auto max-w-2xl">
          <Card className="retro-border bg-card console-glow animate-console-boot">
            <CardContent className="p-8 text-center">
              <div className="space-y-6">
                <div className="w-16 h-16 bg-neon-green retro-border mx-auto animate-blink flex items-center justify-center">
                  <span className="font-pixel text-background text-lg">✓</span>
                </div>
                
                <h3 className="font-pixel text-2xl text-primary animate-blink">
                  CONNECTION ESTABLISHED
                </h3>
                
                <div className="retro-border bg-secondary p-4">
                  <div className="font-pixel text-sm text-secondary-foreground space-y-1">
                    <div>&gt; USER_EMAIL: {email}</div>
                    <div>&gt; STATUS: <span className="text-neon-green animate-blink">CONNECTED</span></div>
                    <div>&gt; ACCESS_LEVEL: UNDERGROUND_EXPLORER</div>
                    <div>&gt; NEXT_UPDATE: PENDING...</div>
                  </div>
                </div>
                
                <p className="font-retro text-muted-foreground">
                  You're now part of the underground network. Stay tuned for exclusive updates,
                  behind-the-scenes content, and early access announcements.
                </p>
              </div>
            </CardContent>
          </Card>
        </div>
      </section>
    );
  }

  return (
    <section className="py-20 px-4 bg-underground-dark relative overflow-hidden">
      {/* Background Glitch Effects */}
      <div className="absolute inset-0 pointer-events-none">
        {Array.from({ length: 8 }).map((_, i) => (
          <div
            key={i}
            className="absolute w-full h-px bg-console-red animate-glitch opacity-10"
            style={{
              top: `${10 + i * 10}%`,
              animationDelay: `${i * 0.4}s`,
              animationDuration: '3s'
            }}
          />
        ))}
      </div>

      <div className="container mx-auto max-w-2xl relative z-10">
        <Card className="retro-border bg-card console-glow overflow-hidden">
          <CardContent className="p-0">
            {/* Header Section */}
            <div className="bg-primary p-6 text-center">
              <h3 className="font-pixel text-xl text-primary-foreground animate-blink mb-2">
                JOIN THE NETWORK
              </h3>
              <p className="font-retro text-primary-foreground/80">
                Stay connected to the underground
              </p>
            </div>

            {/* Terminal Interface */}
            <div className="p-8">
              <div className="retro-border bg-secondary p-4 mb-6">
                <div className="font-pixel text-xs text-secondary-foreground space-y-1">
                  <div>&gt; INITIALIZING CONNECTION PROTOCOL...</div>
                  <div>&gt; SCANNING FOR AVAILABLE NETWORKS...</div>
                  <div>&gt; UNDERGROUND_NETWORK_V2.3 <span className="text-neon-green animate-blink">FOUND</span></div>
                  <div>&gt; ENTER EMAIL TO ESTABLISH CONNECTION:</div>
                </div>
              </div>

              <form onSubmit={handleSubscribe} className="space-y-6">
                {/* Email Input */}
                <div className="space-y-2">
                  <label className="font-pixel text-sm text-accent">
                    EMAIL_ADDRESS:
                  </label>
                  <div className="retro-border bg-background p-3 flex items-center space-x-2">
                    <span className="font-pixel text-xs text-muted-foreground">&gt;</span>
                    <input
                      type="email"
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      placeholder="user@underground.net"
                      className="flex-1 bg-transparent border-none outline-none text-foreground font-retro text-sm"
                      disabled={isLoading}
                    />
                    <span className="animate-blink font-pixel text-accent">█</span>
                  </div>
                </div>

                {/* Benefits */}
                <div className="space-y-3">
                  <h4 className="font-pixel text-accent text-sm">NETWORK_BENEFITS:</h4>
                  <div className="space-y-2">
                    {[
                      'Early access to new areas',
                      'Exclusive developer updates',
                      'Beta testing opportunities',
                      'Underground community access'
                    ].map((benefit, index) => (
                      <div key={index} className="flex items-center space-x-3">
                        <div 
                          className="w-2 h-2 bg-neon-green retro-border animate-blink"
                          style={{ animationDelay: `${index * 0.2}s` }}
                        />
                        <span className="font-retro text-sm text-foreground">
                          {benefit}
                        </span>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Submit Button */}
                <Button
                  type="submit"
                  variant="console"
                  className="w-full relative overflow-hidden"
                  disabled={isLoading}
                >
                  <span className="font-pixel relative z-10">
                    {isLoading ? 'CONNECTING...' : 'ESTABLISH CONNECTION'}
                  </span>
                  
                  {isLoading && (
                    <div className="absolute inset-0 bg-neon-green/20">
                      <div className="w-full h-full bg-neon-green animate-pulse opacity-30" />
                    </div>
                  )}
                </Button>

                {/* Loading Progress */}
                {isLoading && (
                  <div className="retro-border bg-background p-3">
                    <div className="flex justify-between items-center text-xs font-pixel mb-2">
                      <span className="text-muted-foreground">CONNECTION_PROGRESS</span>
                      <span className="text-neon-green animate-blink">██████████ 100%</span>
                    </div>
                    <div className="w-full h-1 bg-muted retro-border">
                      <div 
                        className="h-full bg-neon-green transition-all duration-2000 ease-out animate-pulse"
                        style={{ width: '100%' }}
                      />
                    </div>
                  </div>
                )}
              </form>

              {/* Footer */}
              <div className="mt-6 pt-6 border-t border-border text-center">
                <p className="font-retro text-xs text-muted-foreground">
                  Your data is encrypted and stored securely in our underground servers.
                  <br />
                  No spam, just pure underground goodness.
                </p>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Floating Particles */}
        <div className="absolute inset-0 pointer-events-none">
          {Array.from({ length: 12 }).map((_, i) => (
            <div
              key={i}
              className="absolute w-1 h-1 bg-primary rounded-full animate-float opacity-40"
              style={{
                left: `${Math.random() * 100}%`,
                top: `${Math.random() * 100}%`,
                animationDelay: `${Math.random() * 3}s`,
                animationDuration: `${3 + Math.random() * 2}s`
              }}
            />
          ))}
        </div>
      </div>
    </section>
  );
};

export default NewsletterSignup;