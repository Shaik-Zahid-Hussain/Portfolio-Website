import { ExternalLink, Github } from "lucide-react";
import { Button } from "@/components/ui/button";

type Project = {
  title: string;
  category: string;
  problem: string;
  solution: string;
  impact: string;
  techStack: string[];
  githubUrl: string;
  liveUrl?: string;
  imageUrl?: string;
};

const ProjectCard = ({ project }: { project: Project }) => {
  return (
    <article className="group surface-card overflow-hidden transition-all duration-300 hover:-translate-y-1">
      {project.imageUrl && (
        <div className="relative h-[240px] overflow-hidden border-b border-border bg-muted">
          <img
            src={project.imageUrl}
            alt={project.title}
            className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
          />
          <div className="absolute left-4 top-4 rounded-full border border-border bg-card/90 px-4 py-2 text-[11px] uppercase tracking-[0.3em] text-foreground">
            {project.category}
          </div>
        </div>
      )}

      <div className="p-6 md:p-8">
        <div className="flex items-start justify-between gap-4">
          <div>
            <h3 className="text-xl md:text-2xl font-['Space_Grotesk'] font-semibold text-foreground">
              {project.title}
            </h3>
            <p className="mt-2 text-sm text-muted-foreground font-['Manrope']">{project.impact}</p>
          </div>
          <div className="flex items-center gap-2">
            <Button
              variant="outline"
              size="icon"
              className="h-9 w-9 rounded-full border-border text-foreground hover:border-primary hover:text-primary"
              onClick={() => window.open(project.githubUrl, "_blank")}
            >
              <Github className="w-4 h-4" />
            </Button>
            {project.liveUrl && (
              <Button
                variant="outline"
                size="icon"
                className="h-9 w-9 rounded-full border-border text-foreground hover:border-accent hover:text-accent"
                onClick={() => window.open(project.liveUrl, "_blank")}
              >
                <ExternalLink className="w-4 h-4" />
              </Button>
            )}
          </div>
        </div>

        <div className="mt-6 grid gap-4 text-sm text-muted-foreground font-['Manrope']">
          <div>
            <p className="text-xs uppercase tracking-[0.35em] text-muted-foreground">Problem</p>
            <p className="mt-2 text-foreground/80">{project.problem}</p>
          </div>
          <div>
            <p className="text-xs uppercase tracking-[0.35em] text-muted-foreground">Solution</p>
            <p className="mt-2 text-foreground/80">{project.solution}</p>
          </div>
        </div>

        <div className="mt-6">
          <p className="text-xs uppercase tracking-[0.35em] text-muted-foreground">Tech stack</p>
          <div className="mt-3 flex flex-wrap gap-2">
            {project.techStack.map((tech) => (
              <span key={tech} className="chip">
                {tech}
              </span>
            ))}
          </div>
        </div>
      </div>
    </article>
  );
};

export default ProjectCard;
