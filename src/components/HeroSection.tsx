import { useEffect, useRef } from "react";

const HeroSection = () => {
  const particlesRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    // Create floating particles
    const createParticle = () => {
      if (!particlesRef.current) return;
      
      const particle = document.createElement("div");
      particle.className = "data-particle";
      particle.style.left = "0px";
      particle.style.top = Math.random() * window.innerHeight + "px";
      particle.style.width = Math.random() * 4 + 2 + "px";
      particle.style.height = particle.style.width;
      
      particlesRef.current.appendChild(particle);
      
      // Remove particle after animation
      setTimeout(() => {
        if (particle.parentNode) {
          particle.parentNode.removeChild(particle);
        }
      }, 4000);
    };

    // Create particles periodically
    const interval = setInterval(createParticle, 200);
    
    return () => clearInterval(interval);
  }, []);

  return (
    <section id="home" className="relative min-h-screen flex items-center justify-center overflow-hidden">
      {/* Animated background particles */}
      <div ref={particlesRef} className="absolute inset-0 pointer-events-none"></div>
      


      {/* Content */}
      <div className="relative z-10 text-center max-w-4xl mx-auto px-6">
        <div className="floating">
          <h1 className="text-6xl md:text-8xl font-bold mb-6 text-shimmer">
            Cyber Smart
          </h1>
        </div>
        
        <p className="text-xl md:text-2xl mb-4 text-cyber-glow animate-fade-in" style={{animationDelay: "0.5s"}}>
          Bridging the Digital and Physical Worlds
        </p>
        
        <p className="text-lg md:text-xl mb-8 text-muted-foreground animate-fade-in" style={{animationDelay: "1s"}}>
          Advancing the Future of Cyber-Physical Systems
        </p>
        
      </div>

      {/* Scroll indicator */}
      <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2 animate-bounce">
        <div className="w-6 h-10 border-2 border-primary rounded-full flex justify-center">
          <div className="w-1 h-3 bg-primary rounded-full mt-2"></div>
        </div>
      </div>
    </section>
  );
};

export default HeroSection;