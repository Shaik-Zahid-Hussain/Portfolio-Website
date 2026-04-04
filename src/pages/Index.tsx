import Navigation from "@/components/Navigation";
import Hero from "@/components/Hero";
import About from "@/components/About";
import Skills from "@/components/Skills";
import Projects from "@/components/Projects";
import Experience from "@/components/Experience";
import Education from "@/components/Education";
import Certifications from "@/components/Certifications";
import Contact from "@/components/Contact";
import Footer from "@/components/Footer";
import ScrollReveal from "@/components/ScrollReveal";
import { ThemeToggle } from "@/components/ThemeToggle";

const Index = () => {
  return (
    <div className="min-h-screen text-foreground">
      <ThemeToggle />
      <Navigation />

      <main className="pt-20">
        <div className="mx-auto max-w-7xl">
          <ScrollReveal><Hero /></ScrollReveal>
          <ScrollReveal><About /></ScrollReveal>
          <ScrollReveal><Skills /></ScrollReveal>
          <ScrollReveal><Projects /></ScrollReveal>
          <ScrollReveal><Experience /></ScrollReveal>
          <ScrollReveal><Education /></ScrollReveal>
          <ScrollReveal><Certifications /></ScrollReveal>
          <ScrollReveal><Contact /></ScrollReveal>
          <ScrollReveal delay={200}><Footer /></ScrollReveal>
        </div>
      </main>
    </div>
  );
};

export default Index;
