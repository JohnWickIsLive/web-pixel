import { useEffect, useRef, useState } from "react";

interface AnimatedSectionProps {
  children: React.ReactNode;
  className?: string;
  animation?: "fade-in" | "slide-in-right" | "slide-in-left" | "scale-in" | "bounce-in";
  delay?: number;
  threshold?: number;
}

const AnimatedSection = ({
  children,
  className = "",
  animation = "fade-in",
  delay = 0,
  threshold = 0.1,
}: AnimatedSectionProps) => {
  const [isVisible, setIsVisible] = useState(false);
  const elementRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setTimeout(() => {
            setIsVisible(true);
          }, delay);
        }
      },
      {
        threshold,
        rootMargin: '50px 0px -50px 0px'
      }
    );

    const element = elementRef.current;
    if (element) {
      observer.observe(element);
    }

    return () => {
      if (element) {
        observer.unobserve(element);
      }
    };
  }, [delay, threshold]);

  const getAnimationClass = () => {
    switch (animation) {
      case "slide-in-right":
        return isVisible ? "animate-slide-in-right" : "opacity-0 translate-x-20";
      case "slide-in-left":
        return isVisible ? "animate-slide-in-left" : "opacity-0 -translate-x-20";
      case "scale-in":
        return isVisible ? "animate-scale-in" : "opacity-0 scale-90";
      case "bounce-in":
        return isVisible ? "animate-bounce-in" : "opacity-0 scale-75";
      default:
        return isVisible ? "animate-fade-in-up" : "opacity-0 translate-y-10";
    }
  };

  return (
    <div
      ref={elementRef}
      className={`transition-all duration-700 ${getAnimationClass()} ${className}`}
    >
      {children}
    </div>
  );
};

export default AnimatedSection;