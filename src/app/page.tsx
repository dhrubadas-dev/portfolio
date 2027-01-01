import AboutSection from "@/components/portfolio/AboutSection";
import ContactSection from "@/components/portfolio/ContactSection";
import SkillsProjectsSection from "@/components/portfolio/SkillsProjectsSection";

const Home = () => {
  return (
    <main
      id="main-content"
      tabIndex={-1}
      className="relative isolate z-10 flex-1 outline-none">
      <div
        aria-hidden="true"
        className="hero-glow pointer-events-none absolute inset-x-0 top-0 -z-10 h-[520px]"
      />
      <AboutSection />
      <SkillsProjectsSection />
      <ContactSection />
    </main>
  );
};

export default Home;
