import Header from "../components/Header";
import HeroSection from "../components/HeroSection";
import AboutSection from "../components/AboutSection";
import CampusLifeSection from "../components/CampusLifeSection";

const Index = () => {
  return (
    <div className="relative">
      <Header />
      <main>
        <HeroSection />
        <AboutSection />
        <CampusLifeSection />
      </main>
    </div>
  );
};

export default Index;
