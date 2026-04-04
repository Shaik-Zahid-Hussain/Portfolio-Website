import { Target, TrendingUp, Users, Award } from "lucide-react";

const Summary = () => {
  const highlights = [
    {
      icon: Target,
      title: "Focus Area",
      description: "Python Development & Database Management",
    },
    {
      icon: TrendingUp,
      title: "Experience",
      description: "6 months in Python development",
    },
    {
      icon: Users,
      title: "Projects",
      description: "6+ Real-world Applications Built",
    },
    {
      icon: Award,
      title: "Achievement",
      description: "Optimized Backend & Database Solutions",
    },
  ];

  return (
    <section className="section-padding section-muted relative">
      <div className="absolute inset-0 bg-primary/5 -skew-y-3 origin-right" />

      <div className="container mx-auto relative z-10">
        <div className="max-w-6xl mx-auto">
          <div className="surface-panel p-12 mb-16 text-center">
            <p className="eyebrow">Summary</p>
            <h2 className="headline">Expertise & Impact</h2>
            <p className="text-base md:text-lg text-muted-foreground max-w-4xl mx-auto leading-relaxed">
              Recent B.Tech Computer Science graduate specializing in Software Engineering and Python development.
              Experienced in building scalable backend solutions using Python, Flask, and MySQL.
              Passionate about creating efficient algorithms and robust database architectures.
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            {highlights.map((item, index) => (
              <div
                key={index}
                className="surface-card p-10 text-center transition-all duration-300 hover:-translate-y-2"
              >
                <div className="bg-primary/10 p-5 rounded-2xl w-fit mx-auto mb-6">
                  <item.icon className="w-10 h-10 text-primary" />
                </div>
                <h3 className="text-xl font-semibold text-foreground mb-3 tracking-tight">{item.title}</h3>
                <p className="text-muted-foreground font-medium">{item.description}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default Summary;
