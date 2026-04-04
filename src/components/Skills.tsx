import { FlaskConical, Zap, Box, Coffee } from "lucide-react";

const Skills = () => {
  const techStack = [
    { name: "HTML", icon: <img src="/html logo.png" className="w-7 h-7 object-contain" alt="HTML" /> },
    { name: "CSS", icon: <img src="/css.png" className="w-7 h-7 object-contain" alt="CSS" /> },
    { name: "Javascript", icon: <img src="/-js.png" className="w-7 h-7 object-contain" alt="JS" /> },
    { name: "Python", icon: <img src="/python logo.png" className="w-7 h-7 object-contain" alt="Python" /> },
    { name: "React JS", icon: <img src="/react.png" className="w-7 h-7 object-contain" alt="React" /> },
    { name: "SQL Server", icon: <img src="/mssql logo.png" className="w-7 h-7 object-contain" alt="SQL" /> },
    { name: "Git", icon: <img src="/git.png" className="w-7 h-7 object-contain" alt="Git" /> },
    { name: "AWS", icon: <img src="/icons8-aws-logo-96.png" className="w-7 h-7 object-contain" alt="AWS" /> },
    { name: "Apache Spark", icon: <img src="/Apache_Spark_logo..png" className="w-7 h-7 object-contain" alt="Spark" /> },
    { name: "Databricks", icon: <img src="/databricks.png" className="w-7 h-7 object-contain" alt="Databricks" /> },
    { name: "Jupyter", icon: <img src="/jupyter logo.png" className="w-7 h-7 object-contain" alt="Jupyter" /> },
    { name: "VS Code", icon: <img src="/visual-studio-code-seeklogo.png" className="w-7 h-7 object-contain" alt="VS Code" /> },
    { name: "PyCharm", icon: <img src="/pycharm-seeklogo.png" className="w-7 h-7 object-contain" alt="PyCharm" /> },
    { name: "IntelliJ", icon: <img src="/128px-IntelliJ_IDEA_Icon.svg.png" className="w-7 h-7 object-contain" alt="IntelliJ" /> },
    { name: "Flask", icon: <FlaskConical className="w-5 h-5" /> },
    { name: "Fast API", icon: <Zap className="w-5 h-5" /> },
    { name: "Docker", icon: <Box className="w-5 h-5" /> },
    { name: "Basics of Java", icon: <Coffee className="w-5 h-5" /> },
    { name: "MS Excel", icon: <img src="/ms-office.png" className="w-7 h-7 object-contain" alt="Excel" /> },
  ];

  return (
    <section id="skills" className="section-padding section-surface relative overflow-hidden">
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_top,_hsl(var(--primary)/0.08),_transparent_55%)]" />

      <div className="container mx-auto relative z-10 max-w-6xl">
        <div className="grid gap-10 lg:grid-cols-[0.9fr_1.1fr] items-start">
          <div>
            <p className="eyebrow">Skills</p>
            <h2 className="headline">Technology stack</h2>
            <p className="copy">
              A practical mix of languages, frameworks, data tools, and platforms I use to ship production-ready software.
            </p>
          </div>

          <div className="grid gap-4 sm:grid-cols-2">
            {techStack.map((tech) => (
              <div
                key={tech.name}
                className="surface-card flex items-center gap-4 px-4 py-4 transition-all duration-300 hover:border-primary/40 hover:-translate-y-0.5"
              >
                <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-muted text-primary">
                  {tech.icon}
                </div>
                <span className="text-sm font-semibold text-foreground font-['Manrope']">{tech.name}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default Skills;
