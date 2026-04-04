import { Briefcase } from "lucide-react";

const Experience = () => {
  const experiences = [
    {
      title: "Python Developer",
      company: "Motion Cut, Remote",
      year: "2023",
      description:
        "Built a Python data pipeline to fetch, parse, and clean real-time weather data from the OpenWeatherMap REST API, processing 1,000+ API calls per run and automating what was previously a manual workflow, cutting effort by about 80%. Designed a fault-tolerant JSON-to-dataset transformation layer with modular error handling and debugging logic, integrating output into a live weather application serving real-time updates with under 2s average response latency.",
    },
    {
      title: "Software Developer Intern",
      company: "Renu Sharma Foundation",
      year: "2025",
      description:
        "Developed and shipped 10+ responsive UI modules in HTML5, CSS3, and JavaScript following Agile sprint cycles, achieving cross-device compatibility with zero post-release regressions. Refactored the component library to eliminate redundant styling code, reducing CSS duplication by about 30% and improving delivery speed across multiple sprint cycles while collaborating with the design team in review and QA.",
    },
  ];

  return (
    <section id="experience" className="section-padding bg-[#f2f2f2]">
      <div className="container mx-auto max-w-6xl">
        <div className="text-center mb-14">
          <p className="text-sm uppercase tracking-[0.35em] text-teal-700 font-semibold">Internship</p>
          <div className="mt-3 h-px w-40 bg-teal-200 mx-auto" />
        </div>

        <div className="relative">
          <div className="absolute left-1/2 top-0 h-full w-[3px] -translate-x-1/2 bg-slate-900/80 z-0" />

          <div className="space-y-14 relative z-10">
            {experiences.map((exp, index) => {
              const isLeft = index % 2 === 0;
              const pointerClass = isLeft
                ? "before:content-[''] before:absolute before:top-8 before:-right-3 before:border-y-[10px] before:border-y-transparent before:border-l-[12px] before:border-l-white"
                : "before:content-[''] before:absolute before:top-8 before:-left-3 before:border-y-[10px] before:border-y-transparent before:border-r-[12px] before:border-r-white";
              return (
                <div key={exp.title} className="grid grid-cols-1 md:grid-cols-[1fr_auto_1fr] items-center gap-6">
                  <div className="order-2 md:order-1 md:pr-12">
                    {isLeft && (
                      <div className={`relative bg-white border border-slate-200 rounded-xl shadow-[0_12px_24px_rgba(0,0,0,0.08)] p-6 max-w-[520px] ml-auto ${pointerClass}`}>
                        <h3 className="text-lg font-semibold text-teal-700">{exp.title}</h3>
                        <p className="mt-1 text-sm text-slate-600">{exp.company}</p>
                        <p className="mt-3 text-sm text-slate-900 leading-relaxed">{exp.description}</p>
                      </div>
                    )}
                  </div>

                  <div className="order-1 md:order-2 flex items-center gap-4 justify-center">
                    {isLeft && <span className="text-xs font-semibold text-slate-700 tracking-wide">{exp.year}</span>}
                    <div className="h-14 w-14 rounded-full bg-teal-600 border-4 border-white shadow-[0_8px_18px_rgba(0,0,0,0.12)] flex items-center justify-center">
                      <Briefcase className="h-6 w-6 text-white" />
                    </div>
                    {!isLeft && <span className="text-xs font-semibold text-slate-700 tracking-wide">{exp.year}</span>}
                  </div>

                  <div className="order-3 md:order-3 md:pl-12">
                    {!isLeft && (
                      <div className={`relative bg-white border border-slate-200 rounded-xl shadow-[0_12px_24px_rgba(0,0,0,0.08)] p-6 max-w-[520px] mr-auto ${pointerClass}`}>
                        <h3 className="text-lg font-semibold text-teal-700">{exp.title}</h3>
                        <p className="mt-1 text-sm text-slate-600">{exp.company}</p>
                        <p className="mt-3 text-sm text-slate-900 leading-relaxed">{exp.description}</p>
                      </div>
                    )}
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
};

export default Experience;
