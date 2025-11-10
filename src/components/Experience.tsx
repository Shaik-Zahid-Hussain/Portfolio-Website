import React from 'react';

const Experience = () => {
  const experiences = [
    {
      title: 'Python Developer Intern',
      company: 'Motion Cut',
      duration: 'September 2023 - October 2024',
      type: 'Internship',

      color: 'from-violet-500 via-purple-500 to-pink-500',
      bgPattern: 'from-violet-500/10 via-purple-500/5 to-pink-500/10',
      achievements: [
        'Performed data cleaning, analysis, and visualization to extract actionable insights',
        'Developed Python scripts for automated data extraction and report generation',
        'Utilized statistical methods to identify trends and support decision-making'
      ],
      skills: ['Python', 'OpenWeatherAPI', 'Flask', 'Jupyter NoteBook'],
      impact: '95% accuracy improvement'
    }
  ];

  return (
    <section id="experience" className="py-20 relative overflow-hidden" style={{backgroundColor: '#e0f2fe'}}>

      
      <div className="container mx-auto px-6 relative z-10">
        <div className="max-w-6xl mx-auto">
          {/* Stunning Section Header */}
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
              Work Experience
            </h2>
            <div className="w-20 h-1 bg-blue-600 mx-auto rounded-full"></div>
          </div>

          {/* Spectacular Experience Cards */}
          <div className="space-y-12">
            {experiences.map((exp, index) => (
              <div
                key={index}
                className="relative group animate-fade-in"
                style={{ animationDelay: `${index * 0.3}s` }}
              >
                {/* Magical Timeline */}
                <div className="absolute left-12 top-24 bottom-0 w-1 bg-gradient-to-b from-blue-500 via-purple-500 to-pink-500 opacity-40 group-last:hidden rounded-full shadow-lg"></div>
                
                <div className="relative">

                  
                  <div className="glass p-10 rounded-[2rem] shadow-2xl hover:shadow-purple-500/20 hover:-translate-y-2 hover:scale-105 transition-all duration-500 relative overflow-hidden border border-white/20">

                    
                    <div className="flex flex-col lg:flex-row lg:items-start space-y-8 lg:space-y-0 lg:space-x-10 relative z-10">
                      {/* Duration */}
                      <div className="lg:shrink-0">
                        <div className="mt-8 text-center lg:text-left space-y-4">
                          <div className="glass px-6 py-3 rounded-2xl inline-flex items-center space-x-3 shadow-lg border border-white/30">
                            <span className="font-semibold text-gray-700">{exp.duration}</span>
                          </div>
                          <div>
                            <span className="inline-flex items-center space-x-2 px-6 py-3 bg-blue-600 text-white rounded-2xl font-bold shadow-xl transition-all duration-300">
                              <span>{exp.type}</span>
                            </span>
                          </div>
                        </div>
                      </div>

                      {/* Magnificent Experience Details */}
                      <div className="flex-1">
                        <div className="mb-10">
                          <h3 className="text-4xl font-bold mb-4 bg-gradient-to-r from-purple-600 to-pink-600 bg-clip-text text-transparent">
                            {exp.title}
                          </h3>
                          <div className="flex items-center justify-center lg:justify-start space-x-4">
                            <p className="text-2xl font-bold text-gray-800">{exp.company}</p>
                          </div>
                          <div className="mt-4 inline-flex items-center space-x-2 px-4 py-2 bg-green-100 rounded-full">
                            <span className="text-green-700 font-semibold">{exp.impact}</span>
                          </div>
                        </div>

                        {/* Stunning Achievements */}
                        <div className="space-y-6 mb-10">
                          {exp.achievements.map((achievement, achIndex) => (
                            <div key={achIndex} className="flex items-start space-x-5 group/item hover:bg-white/50 p-4 rounded-2xl transition-all duration-300">
                              <div className="w-2 h-2 bg-blue-600 rounded-full mt-3 flex-shrink-0"></div>
                              <p className="text-gray-700 leading-relaxed text-lg font-medium group-hover/item:text-gray-900 transition-colors">
                                {achievement}
                              </p>
                            </div>
                          ))}
                        </div>

                        {/* Dazzling Skills Tags */}
                        <div className="flex flex-wrap gap-4">
                          {exp.skills.map((skill, skillIndex) => (
                            <span
                              key={skillIndex}
                              className="px-6 py-3 bg-gradient-to-r from-blue-100 to-purple-100 text-purple-700 rounded-2xl font-bold hover:from-purple-500 hover:to-pink-500 hover:text-white transition-all duration-300 cursor-pointer shadow-lg hover:shadow-purple-500/30 hover:scale-105"
                            >
                              {skill}
                            </span>
                          ))}
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default Experience;
