import { GraduationCap } from "lucide-react";

const Education = () => {
  const educationData = [
    {
      title: "B.Tech",
      institution: "Jawaharlal Nehru Technological University Anantapur, Andhra Pradesh, India",
      field: "Computer Science and Engineering",
      year: "2021-2026",
    },
    {
      title: "Intermediate",
      institution: "Penchal Reddy High School Rayachoty, Andhra Pradesh, India",
      field: "MPC",
      year: "2019-2020",
    },
    {
      title: "Secondary Education",
      institution: "Sri Raju High School Rayachoty, Andhra Pradesh, India",
      field: "",
      year: "2018-2019",
    },
  ];

  return (
    <section id="education" className="section-padding bg-[#f2f2f2]">
      <div className="container mx-auto max-w-6xl">
        <div className="text-center mb-14">
          <p className="text-sm uppercase tracking-[0.35em] text-teal-700 font-semibold">Education Details</p>
          <div className="mt-3 h-px w-48 bg-teal-200 mx-auto" />
        </div>

        <div className="relative">
          <div className="absolute left-1/2 top-0 h-full w-[3px] -translate-x-1/2 bg-slate-900/80 z-0" />

          <div className="space-y-14 relative z-10">
            {educationData.map((edu, index) => {
              const isLeft = index % 2 === 0;
              const pointerClass = isLeft
                ? "before:content-[''] before:absolute before:top-8 before:-right-3 before:border-y-[10px] before:border-y-transparent before:border-l-[12px] before:border-l-white"
                : "before:content-[''] before:absolute before:top-8 before:-left-3 before:border-y-[10px] before:border-y-transparent before:border-r-[12px] before:border-r-white";
              return (
                <div key={edu.title} className="grid grid-cols-1 md:grid-cols-[1fr_auto_1fr] items-center gap-6">
                  <div className="order-2 md:order-1 md:pr-12">
                    {isLeft && (
                      <div className={`relative bg-white border border-slate-200 rounded-xl shadow-[0_12px_24px_rgba(0,0,0,0.08)] p-6 max-w-[460px] ml-auto ${pointerClass}`}>
                        <h3 className="text-lg font-semibold text-teal-700">{edu.title}</h3>
                        <p className="mt-1 text-sm text-slate-600">{edu.institution}</p>
                        {edu.field && <p className="mt-3 text-sm text-slate-900 font-medium">{edu.field}</p>}
                      </div>
                    )}
                  </div>

                  <div className="order-1 md:order-2 flex items-center gap-4 justify-center">
                    {isLeft && <span className="text-xs font-semibold text-slate-700 tracking-wide">{edu.year}</span>}
                    <div className="h-14 w-14 rounded-full bg-teal-600 border-4 border-white shadow-[0_8px_18px_rgba(0,0,0,0.12)] flex items-center justify-center">
                      <GraduationCap className="h-6 w-6 text-white" />
                    </div>
                    {!isLeft && <span className="text-xs font-semibold text-slate-700 tracking-wide">{edu.year}</span>}
                  </div>

                  <div className="order-3 md:order-3 md:pl-12">
                    {!isLeft && (
                      <div className={`relative bg-white border border-slate-200 rounded-xl shadow-[0_12px_24px_rgba(0,0,0,0.08)] p-6 max-w-[460px] mr-auto ${pointerClass}`}>
                        <h3 className="text-lg font-semibold text-teal-700">{edu.title}</h3>
                        <p className="mt-1 text-sm text-slate-600">{edu.institution}</p>
                        {edu.field && <p className="mt-3 text-sm text-slate-900 font-medium">{edu.field}</p>}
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

export default Education;
