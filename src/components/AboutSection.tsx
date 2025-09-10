import { useEffect, useRef, useState } from "react";

const AboutSection = () => {
  const sectionRef = useRef<HTMLElement>(null);
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
        }
      },
      { threshold: 0.3 }
    );

    if (sectionRef.current) {
      observer.observe(sectionRef.current);
    }

    return () => observer.disconnect();
  }, []);

  const features = [
    { icon: "🌐", title: "Internet of Things (IoT)", desc: "sensor networks" },
    { icon: "🤖", title: "Autonomous systems", desc: "and robotics" },
    { icon: "⚡", title: "Smart grid", desc: "energy management" },
    { icon: "🏭", title: "Industrial automation", desc: "Industry 4.0" },
    { icon: "💻", title: "Edge computing", desc: "real-time systems" },
    { icon: "🔒", title: "Cybersecurity", desc: "critical infrastructure" }
  ];

  return (
    <section 
      ref={sectionRef}
      id="about" 
      className="min-h-screen py-20 relative overflow-hidden"
    >
      {/* Background effects */}
      <div className="absolute inset-0 bg-gradient-to-b from-transparent via-primary/5 to-transparent"></div>
      
      <div className="container mx-auto px-6 relative z-10">
        <div className={`text-center mb-16 transition-all duration-1000 ${isVisible ? 'animate-fade-in' : 'opacity-0'}`}>
          <h2 className="text-4xl md:text-6xl font-bold mb-6 text-shimmer">
            About Cyber Smart
          </h2>
        </div>

        <div className="grid lg:grid-cols-2 gap-12 items-center">
          {/* Content */}
          <div className={`transition-all duration-1000 delay-300 ${isVisible ? 'animate-fade-in' : 'opacity-0'}`}>
            <div className="holo-card p-8">
              <p className="text-lg leading-relaxed mb-6 text-foreground/90">
                At Cyber Smart, we stand at the forefront of cyber-physical systems innovation, where the digital and physical realms converge to create intelligent, interconnected solutions. Our institution is dedicated to advancing the next generation of engineers, researchers, and innovators who will shape the future of smart cities, autonomous systems, and intelligent manufacturing.
              </p>
              
              <p className="text-lg leading-relaxed mb-8 text-foreground/90">
                We combine theoretical excellence with hands-on experience, providing our students and researchers with access to state-of-the-art laboratories, simulation environments, and industry partnerships. Our multidisciplinary approach integrates computer science, electrical engineering, mechanical engineering, and data science to solve complex real-world challenges.
              </p>
              
              <h3 className="text-2xl font-bold mb-6 text-cyber-glow">Our cutting-edge research focuses on:</h3>
            </div>
          </div>

          {/* Features Grid */}
          <div className={`transition-all duration-1000 delay-500 ${isVisible ? 'animate-fade-in' : 'opacity-0'}`}>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {features.map((feature, index) => (
                <div 
                  key={index}
                  className="holo-card p-6 text-center floating"
                  style={{animationDelay: `${index * 0.2}s`}}
                >
                  <div className="text-3xl mb-3">{feature.icon}</div>
                  <h4 className="font-bold text-primary mb-2">{feature.title}</h4>
                  <p className="text-sm text-muted-foreground">{feature.desc}</p>
                </div>
              ))}
            </div>
          </div>
        </div>

      </div>
    </section>
  );
};

export default AboutSection;