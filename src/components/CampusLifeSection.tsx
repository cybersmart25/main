import { useEffect, useRef, useState } from "react";

const CampusLifeSection = () => {
  const sectionRef = useRef<HTMLElement>(null);
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
        }
      },
      { threshold: 0.2 }
    );

    if (sectionRef.current) {
      observer.observe(sectionRef.current);
    }

    return () => observer.disconnect();
  }, []);

  const campusFeatures = [
    {
      title: "Innovation Labs & Maker Spaces",
      description: "Our campus features world-class facilities including robotics labs, IoT testing environments, and collaborative maker spaces equipped with 3D printers, laser cutters, and rapid prototyping tools. Students have 24/7 access to experiment with emerging technologies.",
      icon: "🔬"
    },
    {
      title: "Research Opportunities",
      description: "Undergraduate and graduate students work alongside renowned faculty on groundbreaking research projects, from developing smart city infrastructure to creating next-generation autonomous vehicles. Our research groups regularly publish in top-tier conferences and collaborate with leading tech companies.",
      icon: "🚀"
    },
    {
      title: "Tech Communities & Clubs",
      description: "Join dynamic student organizations like the Robotics Society, Cybersecurity Club, AI Research Group, and Maker Collective. These communities host hackathons, tech talks, and innovation challenges throughout the year.",
      icon: "👥"
    }
  ];

  return (
    <section 
      ref={sectionRef}
      id="campus" 
      className="min-h-screen py-20 relative overflow-hidden"
    >
      {/* Background gradient */}
      <div className="absolute inset-0 bg-gradient-to-t from-background via-accent/5 to-background"></div>
      

      <div className="container mx-auto px-6 relative z-10">
        <div className={`text-center mb-16 transition-all duration-1000 ${isVisible ? 'animate-fade-in' : 'opacity-0'}`}>
          <h2 className="text-4xl md:text-6xl font-bold mb-6 text-shimmer">
            Campus Life
          </h2>
          <p className="text-xl text-cyber-glow max-w-3xl mx-auto">
            Where Innovation Meets Community
          </p>
        </div>

        <div className={`max-w-4xl mx-auto mb-12 transition-all duration-1000 delay-300 ${isVisible ? 'animate-fade-in' : 'opacity-0'}`}>
          <div className="holo-card p-8 text-center">
            <p className="text-lg leading-relaxed text-foreground/90">
              Life at Cyber Smart extends far beyond the classroom, creating a vibrant ecosystem where future technology leaders collaborate, innovate, and grow together.
            </p>
          </div>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8 mb-16">
          {campusFeatures.map((feature, index) => (
            <div 
              key={index}
              className={`holo-card p-6 transition-all duration-1000 hover:scale-105 ${
                isVisible ? 'animate-fade-in' : 'opacity-0'
              }`}
              style={{animationDelay: `${index * 0.2 + 0.5}s`}}
            >
              <div className="text-4xl mb-4 text-center">{feature.icon}</div>
              <h3 className="text-xl font-bold mb-4 text-primary text-center">
                {feature.title}
              </h3>
              <p className="text-foreground/80 leading-relaxed">
                {feature.description}
              </p>
            </div>
          ))}
        </div>

      </div>

    </section>
  );
};

export default CampusLifeSection;