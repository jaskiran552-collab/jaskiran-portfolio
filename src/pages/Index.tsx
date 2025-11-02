import Navigation from "@/components/Navigation";
import Hero from "@/components/Hero";
import About from "@/components/About";
import Projects from "@/components/Projects";
import Skills from "@/components/Skills";
import Contact from "@/components/Contact";
import Footer from "@/components/Footer";
import ScrollToTop from "@/components/ScrollToTop";
import WorkExperience from "@/components/WorkExperience";
import Resume from "../components/Resume";



const Index = () => {
  return (
    <div className="min-h-screen">
      <Navigation />
      <Hero />
      <About />
      <Projects />
      <Skills />
      <WorkExperience/>
      <Resume/>
      <Contact />
      <Footer />
      <ScrollToTop />
    </div>
  );
};

export default Index;
