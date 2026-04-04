import { Download, FileText } from "lucide-react";
import { Button } from "@/components/ui/button";

const Resume = () => {
  const handleViewResume = () => {
    window.open("/ZahidHussain_SWE1.pdf", "_blank");
  };

  const handleDownloadResume = () => {
    const link = document.createElement("a");
    link.href = "/ZahidHussain_SWE1.pdf";
    link.download = "ZahidHussain_SWE1.pdf";
    link.click();
  };

  const resumePath = "/ZahidHussain_SWE1.pdf";

  return (
    <section id="resume" className="section-padding section-surface relative overflow-hidden">
      <div className="absolute inset-0 bg-primary/5 -skew-y-3 origin-left" />

      <div className="container mx-auto relative z-10">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-16">
            <p className="eyebrow">Resume</p>
            <h2 className="headline">Professional resume</h2>
          </div>

          <div className="surface-panel p-10 md:p-16 relative">
            <div className="text-center mb-12">
              <h3 className="text-2xl md:text-3xl font-['Space_Grotesk'] font-semibold text-foreground mb-6">
                Expertise Overview
              </h3>
              <p className="text-base md:text-lg text-muted-foreground max-w-2xl mx-auto leading-relaxed">
                Download my comprehensive CV to explore my technical journey, architectural contributions, and engineering impact in detail.
              </p>
            </div>

            <div className="flex flex-col sm:flex-row items-center justify-center gap-6 mb-16">
              <Button size="lg" onClick={handleDownloadResume} className="rounded-full bg-primary text-primary-foreground px-8">
                <Download className="mr-3" size={20} />
                Download CV (PDF)
              </Button>
              <Button size="lg" variant="outline" onClick={handleViewResume} className="rounded-full px-8">
                <FileText className="mr-3" size={20} />
                View Full Version
              </Button>
            </div>

            <div className="surface-card overflow-hidden h-[600px] relative group">
              <div className="absolute inset-0 bg-background/10 backdrop-blur-[2px] z-10 pointer-events-none group-hover:backdrop-blur-0 transition-all duration-700" />
              <iframe
                src={resumePath}
                className="w-full h-full border-none shadow-2xl rounded-2xl pointer-events-auto"
                title="Resume Preview"
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Resume;
