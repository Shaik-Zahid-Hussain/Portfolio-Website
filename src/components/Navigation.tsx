import { useState } from "react";
import { Menu, X, Home, User, Briefcase, LayoutGrid, Code, Mail } from "lucide-react";

const navLinks = [
  { id: "home", label: "Home", href: "#home", icon: Home },
  { id: "about", label: "About", href: "#about", icon: User },
  { id: "experience", label: "Experience", href: "#experience", icon: Briefcase },
  { id: "skills", label: "Skills", href: "#skills", icon: Code },
  { id: "projects", label: "Projects", href: "#projects", icon: LayoutGrid },
  { id: "contact", label: "Contact", href: "#contact", icon: Mail },
];

const Navigation = () => {
  const [isMobileOpen, setIsMobileOpen] = useState(false);

  const scrollToSection = (href: string) => {
    const id = href.replace("#", "");
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: "smooth" });
    }
    setIsMobileOpen(false);
  };

  return (
    <>
      <header className="fixed top-0 left-0 right-0 z-50 bg-foreground text-background shadow-[0_10px_30px_rgba(15,23,42,0.2)]">
        <div className="mx-auto max-w-7xl px-6 md:px-12">
          <div className="flex h-16 items-center justify-between">
            <div className="text-lg md:text-xl font-['Space_Grotesk'] font-semibold tracking-wide">
              Zahid Hussain
            </div>

            <nav className="hidden lg:flex items-center gap-8 text-sm font-medium">
              {navLinks.map((link) => (
                <button
                  key={link.id}
                  onClick={() => scrollToSection(link.href)}
                  className="group relative transition hover:text-primary-foreground"
                >
                  {link.label}
                  <span className="pointer-events-none absolute -bottom-2 left-0 h-[2px] w-0 bg-primary-foreground transition-all duration-300 group-hover:w-full" />
                </button>
              ))}
            </nav>

            <button
              type="button"
              className="lg:hidden inline-flex items-center justify-center rounded-full border border-white/20 bg-white/10 p-2 text-background"
              onClick={() => setIsMobileOpen(true)}
              aria-label="Open menu"
            >
              <Menu className="h-5 w-5" />
            </button>
          </div>
        </div>
      </header>

      <div
        className={`fixed inset-0 z-50 bg-foreground/95 text-background backdrop-blur-sm transition-transform lg:hidden ${
          isMobileOpen ? "translate-x-0" : "-translate-x-full"
        }`}
      >
        <div className="flex items-center justify-between border-b border-white/10 px-6 py-5">
          <div className="text-lg font-['Space_Grotesk'] font-semibold">Navigation</div>
          <button
            type="button"
            className="rounded-full border border-white/20 bg-white/10 p-2"
            onClick={() => setIsMobileOpen(false)}
            aria-label="Close menu"
          >
            <X className="h-5 w-5" />
          </button>
        </div>
        <div className="space-y-2 px-6 py-6">
          {navLinks.map((link) => (
            <button
              key={link.id}
              onClick={() => scrollToSection(link.href)}
              className="flex w-full items-center gap-3 rounded-2xl border border-white/15 bg-white/5 px-4 py-4 text-left text-sm font-semibold"
            >
              <link.icon className="h-4 w-4" />
              <span>{link.label}</span>
            </button>
          ))}
        </div>
      </div>
    </>
  );
};

export default Navigation;
