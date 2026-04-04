import { ArrowUp, Mail } from "lucide-react";

const Footer = () => {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <footer className="relative bg-card text-foreground border-t border-border">
      <div className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-primary/60 to-transparent" />
      <div className="container mx-auto px-6 py-12">
        <div className="flex flex-col gap-8 md:flex-row md:items-center md:justify-between">
          <div>
            <p className="eyebrow">Let's connect</p>
            <h3 className="mt-3 text-2xl md:text-3xl font-['Space_Grotesk'] font-semibold text-foreground">
              Open to internships and full stack roles.
            </h3>
          </div>
          <div className="flex items-center gap-3 rounded-full border border-border bg-muted px-4 py-2 text-sm text-foreground font-['Manrope']">
            <Mail className="h-4 w-4" />
            <span>Reach out via the contact section</span>
          </div>
        </div>

        <div className="mt-10 flex flex-col gap-4 md:flex-row md:items-center md:justify-between border-t border-border pt-6">
          <p className="text-sm text-muted-foreground font-['Manrope']">
            Crafted with care by <span className="text-foreground font-semibold">Shaik Zahid Hussain</span> © {new Date().getFullYear()}
          </p>
          <button
            onClick={scrollToTop}
            className="inline-flex items-center gap-2 rounded-full border border-border bg-card px-5 py-2 text-xs uppercase tracking-[0.35em] text-foreground hover:bg-muted transition"
            aria-label="Back to top"
          >
            Back to top
            <ArrowUp className="h-4 w-4" />
          </button>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
