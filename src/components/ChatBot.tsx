import { useState, useRef, useEffect } from "react";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Bot, Send, X, MessageCircle, Minimize2 } from "lucide-react";

interface Message {
  id: number;
  text: string;
  isBot: boolean;
  timestamp: Date;
}

const ChatBot = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [isMinimized, setIsMinimized] = useState(false);
  const [messages, setMessages] = useState<Message[]>([
    {
      id: 1,
      text: "¡Hola viajero! Soy AIDEN, tu asistente para el mundo subterráneo. ¿En qué puedo ayudarte?",
      isBot: true,
      timestamp: new Date()
    }
  ]);
  const [inputValue, setInputValue] = useState("");
  const [isTyping, setIsTyping] = useState(false);
  const messagesEndRef = useRef<HTMLDivElement>(null);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages]);

  const botResponses = [
    "🎮 Eastward es una aventura pixel-art increíble. ¿Te interesa saber más sobre la historia?",
    "🚇 El mundo subterráneo está lleno de misterios. ¿Qué aspecto del juego te gustaría explorar?",
    "⚡ Las mecánicas de combate son muy fluidas. ¿Quieres ver algunos gameplays?",
    "🗺️ Hay múltiples zonas por descubrir. ¿Te gustaría ver el mapa del mundo?",
    "👥 Los personajes tienen historias fascinantes. ¿Quieres conocer más sobre ellos?",
    "🎵 La banda sonora es épica. ¿Te interesa escuchar algunos tracks?",
    "📱 Puedes contactarnos por WhatsApp para más información. ¡Estamos aquí para ayudarte!",
    "🎯 ¿Hay alguna característica específica del juego que te interese más?"
  ];

  const handleSendMessage = async () => {
    if (!inputValue.trim()) return;

    const userMessage: Message = {
      id: Date.now(),
      text: inputValue,
      isBot: false,
      timestamp: new Date()
    };

    setMessages(prev => [...prev, userMessage]);
    setInputValue("");
    setIsTyping(true);

    // Simular respuesta del bot
    setTimeout(() => {
      const randomResponse = botResponses[Math.floor(Math.random() * botResponses.length)];
      const botMessage: Message = {
        id: Date.now() + 1,
        text: randomResponse,
        isBot: true,
        timestamp: new Date()
      };
      setMessages(prev => [...prev, botMessage]);
      setIsTyping(false);
    }, 1500);
  };

  const handleKeyPress = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter') {
      handleSendMessage();
    }
  };

  if (!isOpen) {
    return (
      <div className="fixed bottom-20 sm:bottom-24 right-4 sm:right-6 z-40">
        <Button
          onClick={() => setIsOpen(true)}
          className="w-12 h-12 sm:w-14 sm:h-14 rounded-full bg-primary hover:bg-primary/90 console-glow relative overflow-hidden"
          size="icon"
        >
          
          <Bot className="w-5 h-5 sm:w-7 sm:h-7" />
          
        </Button>
      </div>
    );
  }

  return (
    <div className="fixed bottom-4 sm:bottom-6 right-4 sm:right-6 z-40 w-72 sm:w-80 h-80 sm:h-96">
      <Card className={`
        retro-border bg-card console-glow h-full flex flex-col overflow-hidden
        transition-all duration-300 transform
        ${isMinimized ? 'h-12' : 'h-80 sm:h-96'}
      `}>
        {/* Header */}
        <div className="flex items-center justify-between p-4 border-b border-border bg-secondary">
          <div className="flex items-center space-x-3">
            <div className="relative">
              <Bot className="w-6 h-6 text-primary" />
              <div className="absolute -top-1 -right-1 w-3 h-3 bg-neon-green rounded-full"></div>
            </div>
            <div>
              <h3 className="font-pixel text-sm text-primary">AIDEN</h3>
              <p className="font-retro text-xs text-accent">● En línea</p>
            </div>
          </div>
          <div className="flex space-x-1">
            <Button
              variant="ghost"
              size="icon"
              onClick={() => setIsMinimized(!isMinimized)}
              className="w-8 h-8 hover:bg-muted"
            >
              <Minimize2 className="w-4 h-4" />
            </Button>
            <Button
              variant="ghost"
              size="icon"
              onClick={() => setIsOpen(false)}
              className="w-8 h-8 hover:bg-destructive hover:text-destructive-foreground"
            >
              <X className="w-4 h-4" />
            </Button>
          </div>
        </div>

        {!isMinimized && (
          <>
            {/* Messages */}
            <div className="flex-1 overflow-y-auto p-4 space-y-4 bg-gradient-to-b from-background to-card">
              {messages.map((message) => (
                <div
                  key={message.id}
                  className={`flex ${message.isBot ? 'justify-start' : 'justify-end'} animate-fade-in`}
                >
                  <div
                    className={`
                      max-w-[80%] p-3 rounded-sm font-retro text-sm retro-border
                      ${message.isBot 
                        ? 'bg-secondary text-secondary-foreground' 
                        : 'bg-primary text-primary-foreground'
                      }
                      hover:console-glow transition-all duration-200
                    `}
                  >
                    {message.text}
                    <div className={`text-xs mt-1 opacity-60 ${message.isBot ? 'text-left' : 'text-right'}`}>
                      {message.timestamp.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                    </div>
                  </div>
                </div>
              ))}
              
              {/* Typing Indicator */}
              {isTyping && (
                <div className="flex justify-start animate-fade-in">
                  <div className="bg-secondary text-secondary-foreground p-3 rounded-sm retro-border">
                    <div className="flex space-x-1">
                      <div className="w-2 h-2 bg-primary rounded-full animate-bounce"></div>
                      <div className="w-2 h-2 bg-primary rounded-full animate-bounce" style={{ animationDelay: '0.1s' }}></div>
                      <div className="w-2 h-2 bg-primary rounded-full animate-bounce" style={{ animationDelay: '0.2s' }}></div>
                    </div>
                  </div>
                </div>
              )}
              <div ref={messagesEndRef} />
            </div>

            {/* Input */}
            <div className="p-4 border-t border-border bg-secondary">
              <div className="flex space-x-2">
                <Input
                  value={inputValue}
                  onChange={(e) => setInputValue(e.target.value)}
                  onKeyPress={handleKeyPress}
                  placeholder="Escribe tu mensaje..."
                  className="flex-1 font-retro retro-border bg-background"
                />
                <Button
                  onClick={handleSendMessage}
                  variant="console"
                  size="icon"
                  className="animate-pulse hover:animate-glitch"
                  disabled={!inputValue.trim()}
                >
                  <Send className="w-4 h-4" />
                </Button>
              </div>
            </div>
          </>
        )}
      </Card>
    </div>
  );
};

export default ChatBot;