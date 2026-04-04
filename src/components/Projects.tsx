import ProjectCard from "@/components/ProjectCard";
import { Button } from "@/components/ui/button";

const Projects = () => {
  const projects = [
    {
      title: "Weather Application",
      category: "Weather Application",
      problem: "Existing weather dashboards were slow, inconsistent and lacked production-grade API reliability.",
      solution: "Built a Flask API with OpenWeather integration, caching, error handling and a responsive frontend that delivers stable location-based forecasts.",
      impact: "Deployed a resilient service with live weather updates, reducing data latency and enabling accurate forecasts for 100+ daily users.",
      techStack: ["Python", "Flask", "OpenWeather API", "HTML", "CSS", "JavaScript"],
      githubUrl: "https://github.com/Zahid-Hussain-Shaik/weather-application-.git",
      liveUrl: "https://weather-application-3j46.onrender.com/",
      imageUrl: "/weather_application.jpg",
    },
    {
      title: "AI-Powered Resume Analyzer & Job Matcher",
      category: "Automation pipeline",
      problem: "Resume review was manual and inconsistent, slowing down candidate screening for hiring teams.",
      solution: "Designed a backend service to parse resumes, normalize job descriptions and rank matches using token similarity and keyword relevance.",
      impact: "Enabled faster candidate shortlisting with a service-ready workflow built for integration into recruiting tools.",
      techStack: ["Python", "Flask", "SpaCy", "REST API", "SQL", "HTML"],
      githubUrl: "https://github.com/Zahid-Hussain-Shaik/AI-Powered-Resume-Analyzer-Job-Matcher",
      liveUrl: "https://github.com/Zahid-Hussain-Shaik/AI-Powered-Resume-Analyzer-Job-Matcher",
      imageUrl: "/ai resume.png",
    },
    {
      title: "Spam Mail Detection System",
      category: "Data engineering",
      problem: "Manual email triage made it difficult to manage spam and classify messages consistently.",
      solution: "Built a pipeline with preprocessing, feature extraction and service-level classification logic to label and filter messages reliably.",
      impact: "Delivered an automated filtering workflow that improves email triage efficiency and supports future integration with notification systems.",
      techStack: ["Python", "scikit-learn", "Pandas", "NumPy", "SQL"],
      githubUrl: "https://github.com/Zahid-Hussain-Shaik/Spam_mail_detector.git",
      liveUrl: "https://github.com/Zahid-Hussain-Shaik/Spam_mail_detector.git",
      imageUrl: "/cybersecurity-concept-collage-design.jpg",
    },
    {
      title: "Student Performance Prediction",
      category: "Machine Learning",
      problem: "Educators lack proactive tools to accurately identify at-risk students before their academic performance drops significantly.",
      solution: "Developed a machine learning model utilizing historical academic and demographic data to forecast student outcomes.",
      impact: "Provided a reliable early-warning predictive tool giving teachers actionable insights for timely student intervention.",
      techStack: ["Python", "scikit-learn", "Pandas", "Jupyter Notebook"],
      githubUrl: "https://github.com/Zahid-Hussain-Shaik/StudentPerformancePrediction-ML",
      liveUrl: "https://github.com/Zahid-Hussain-Shaik/StudentPerformancePrediction-ML",
      imageUrl: "/StudentPerformancePrediction.png",
    },
    {
      title: "Real-time Object Detection System",
      category: "Computer Vision",
      problem: "Video monitoring systems require highly accurate, low-latency object detection to be useful in dynamic environments.",
      solution: "Implemented a real-time object detection framework capable of classifying and localizing targets directly from live feeds.",
      impact: "Enabled continuous, automated subject tracking providing high-confidence bounding box predictions for analytics.",
      techStack: ["Python", "OpenCV", "Deep Learning", "Computer Vision"],
      githubUrl: "https://github.com/Zahid-Hussain-Shaik/Object-Detection-Project.git",
      liveUrl: "https://github.com/Zahid-Hussain-Shaik/Object-Detection-Project.git",
      imageUrl: "/body-temperature-coronavirus-pandemic-thermal-image.png",
    },
    {
      title: "E-commerce Platform",
      category: "Full Stack Development",
      problem: "Small businesses struggle to set up robust, scalable online storefronts with integrated payment and inventory management.",
      solution: "Developed a comprehensive e-commerce solution with product cataloging, secure checkout, and an administrative dashboard.",
      impact: "Provided a ready-to-deploy scalable architecture for online retail, supporting seamless transactions and inventory tracking.",
      techStack: ["Python", "Django", "React", "PostgreSQL", "Redux", "Tailwind CSS"],
      githubUrl: "https://github.com/Zahid-Hussain-Shaik",
      liveUrl: "https://github.com/Zahid-Hussain-Shaik",
      imageUrl: "/e-commerence.jpg",
    },
  ];

  return (
    <section id="projects" className="section-padding section-muted">
      <div className="container mx-auto px-6 md:px-12 max-w-6xl">
        <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
          <div>
            <p className="eyebrow">Projects</p>
            <h2 className="headline">Recent builds and engineering highlights.</h2>
          </div>
          <p className="copy max-w-xl">
            Selected engineering work that demonstrates backend delivery, production-ready architecture and reliable problem solving.
          </p>
        </div>

        <div className="mt-12 grid gap-8 lg:grid-cols-2">
          {projects.map((project) => (
            <ProjectCard key={project.title} project={project} />
          ))}
        </div>

        <div className="mt-12 flex justify-center">
          <Button
            size="lg"
            className="h-12 rounded-full bg-foreground text-background font-semibold px-8 hover:opacity-90"
            onClick={() => window.open("https://github.com/Shaik-Zahid-Hussain", "_blank")}
          >
            View full engineering portfolio
          </Button>
        </div>
      </div>
    </section>
  );
};

export default Projects;
