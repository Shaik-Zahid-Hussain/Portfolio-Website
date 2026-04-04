import { Code, Database, Server, ShieldCheck, Linkedin, Github, Mail } from "lucide-react";

const About = () => {
  const highlights = [
    {
      icon: Code,
      title: "Backend systems",
      description: "Designing APIs, services, and data models that stay maintainable.",
    },
    {
      icon: Server,
      title: "Production delivery",
      description: "Shipping features end-to-end with clean code and pragmatic decisions.",
    },
    {
      icon: ShieldCheck,
      title: "Reliable execution",
      description: "Testing, error handling, and performance focus for stable releases.",
    },
  ];

  const strengths = [
    { icon: Code, title: "Software Engineering", description: "Python, TypeScript, React" },
    { icon: Database, title: "Data & Storage", description: "PostgreSQL/MySQL, SQL modeling, query tuning" },
    { icon: Server, title: "API Development", description: "FastAPI/Flask, REST, integrations" },
  ];

  return (
    <section id="about" className="section-padding bg-white relative">
      <div className="container mx-auto px-6 md:px-12 max-w-6xl relative z-10">
        <div className="grid gap-12 lg:grid-cols-[0.95fr_1.05fr] items-center">
          <div className="space-y-8">
            <div>
              <p className="eyebrow">About</p>
              <h2 className="headline">Reliable software, built with clarity.</h2>
            </div>

            <p className="copy">
              I’m a Software Developer who builds dependable backends and clean frontends. I like turning fuzzy requirements into simple, scalable solutions—well-structured APIs, efficient data flows, and UIs that feel fast and polished.
            </p>

            <div className="flex flex-wrap items-center gap-3">
              <a
                href="https://www.linkedin.com/in/shaikzahidhussain"
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-2 rounded-full border border-border bg-background px-4 py-2 text-sm font-semibold text-foreground hover:bg-muted transition-colors"
              >
                <Linkedin className="h-4 w-4 text-[#0a66c2]" />
                LinkedIn
              </a>
              <a
                href="https://github.com/Zahid-Hussain-Shaik"
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-2 rounded-full border border-border bg-background px-4 py-2 text-sm font-semibold text-foreground hover:bg-muted transition-colors"
              >
                <Github className="h-4 w-4" />
                GitHub
              </a>
              <a
                href="mailto:shaikzahidhussain6@gmail.com"
                className="inline-flex items-center gap-2 rounded-full border border-border bg-background px-4 py-2 text-sm font-semibold text-foreground hover:bg-muted transition-colors"
              >
                <Mail className="h-4 w-4 text-primary" />
                Email
              </a>
            </div>

            <div className="grid gap-4">
              {highlights.map((item) => (
                <div
                  key={item.title}
                  className="surface-card-muted flex items-start gap-4 px-5 py-4 rounded-3xl bg-muted/70 hover:bg-muted transition-colors"
                >
                  <div className="h-10 w-10 rounded-xl bg-white text-primary border border-border flex items-center justify-center">
                    <item.icon className="h-5 w-5" />
                  </div>
                  <div>
                    <h3 className="text-base font-semibold text-foreground font-['Space_Grotesk']">{item.title}</h3>
                    <p className="mt-1 text-sm text-muted-foreground font-['Manrope']">{item.description}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="space-y-6">
            <div className="surface-panel p-6 md:p-8">
              <div className="aspect-[5/4] overflow-hidden rounded-3xl border border-border bg-muted shadow-[0_18px_40px_rgba(15,23,42,0.10)]">
                <img
                  src="/favicon.jpg"
                  alt="Zahid Hussain"
                  className="h-full w-full object-cover object-[center_28%]"
                />
              </div>

              <div className="mt-6 grid gap-3">
                {strengths.map((item) => (
                  <div
                    key={item.title}
                    className="surface-card-muted flex items-center gap-3 px-4 py-4 rounded-2xl bg-muted/70 hover:bg-muted transition-colors"
                  >
                    <div className="h-10 w-10 rounded-xl bg-white text-foreground flex items-center justify-center border border-border">
                      <item.icon className="h-4 w-4" />
                    </div>
                    <div>
                      <p className="text-sm font-semibold text-foreground font-['Space_Grotesk']">{item.title}</p>
                      <p className="text-xs text-muted-foreground font-['Manrope']">{item.description}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;
