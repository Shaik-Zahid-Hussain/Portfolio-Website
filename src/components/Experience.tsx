import React from 'react';

const Experience = () => {
  const experiences = [
    {
      title: 'Python Developer Intern',
      company: 'Motion Cut',
      duration: 'September 2023 - October 2023',
      type: 'Remote Internship',
      location: 'Remote',
      achievements: [
        'Developed and deployed a real-time weather application using Python Flask framework',
        'Integrated OpenWeather API for live weather data processing and visualization',
        'Implemented data cleaning and analysis workflows for weather pattern insights',
        'Created automated scripts for data extraction and report generation',
        'Built responsive web interfaces using HTML, CSS, and JavaScript'
      ],
      skills: ['Python', 'Flask', 'OpenWeather API', 'HTML/CSS', 'JavaScript', 'Data Analysis'],
      impact: 'Successfully delivered production-ready weather application with 99% uptime'
    },
    {
      title: 'Machine Learning Intern',
      company: 'Bharat Intern',
      duration: 'August 2023 - September 2023',
      type: 'Virtual Internship',
      location: 'Remote',
      achievements: [
        'Developed machine learning models for predictive analytics and classification tasks',
        'Implemented spam email detection system achieving 95% accuracy using NLP techniques',
        'Built student performance prediction model using regression and classification algorithms',
        'Performed feature engineering and model optimization for improved performance',
        'Created data visualizations and insights reports for stakeholder presentations'
      ],
      skills: ['Python', 'Scikit-learn', 'Pandas', 'NumPy', 'Machine Learning', 'Data Visualization'],
      impact: 'Achieved 95% model accuracy in spam detection and performance prediction systems'
    },
    {
      title: 'Frontend Developer Intern',
      company: 'RenuSharma Foundation',
      duration: 'July 2023 - August 2023',
      type: 'Remote Internship',
      location: 'Remote',
      achievements: [
        'Developed responsive web applications using modern frontend technologies',
        'Collaborated with design team to implement user-friendly interfaces',
        'Optimized website performance and ensured cross-browser compatibility',
        'Implemented interactive features and dynamic content management',
        'Contributed to open-source projects and community development initiatives'
      ],
      skills: ['HTML5', 'CSS3', 'JavaScript', 'React.js', 'Responsive Design', 'Git'],
      impact: 'Improved website performance by 40% and enhanced user experience'
    }
  ];

  return (
    <section id="experience" className="py-20" style={{backgroundColor: '#e0f2fe'}}>
      <div className="container mx-auto px-6">
        <div className="max-w-6xl mx-auto">
          {/* Section Header */}
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
              Work Experience
            </h2>
            <div className="w-20 h-1 bg-blue-600 mx-auto rounded-full"></div>
          </div>

          {/* Experience Cards */}
          <div className="space-y-8">
            {experiences.map((exp, index) => (
              <div key={index} className="bg-white rounded-lg shadow-md p-8 hover:shadow-lg transition-shadow duration-300">
                <div className="flex flex-col lg:flex-row lg:items-start space-y-6 lg:space-y-0 lg:space-x-8">
                  {/* Duration */}
                  <div className="lg:shrink-0">
                    <div className="text-center lg:text-left space-y-3">
                      <div className="bg-gray-100 px-4 py-2 rounded-lg inline-block">
                        <span className="font-semibold text-gray-700">{exp.duration}</span>
                      </div>
                      <div>
                        <span className="inline-block px-4 py-2 bg-blue-600 text-white rounded-lg font-medium">
                          {exp.type}
                        </span>
                      </div>
                    </div>
                  </div>

                  {/* Experience Details */}
                  <div className="flex-1">
                    <div className="mb-6">
                      <h3 className="text-2xl font-bold mb-2 text-gray-900">
                        {exp.title}
                      </h3>
                      <p className="text-xl font-semibold text-gray-800 mb-3">{exp.company}</p>
                      <div className="flex items-center space-x-4 mb-2">
                        <span className="text-gray-600 text-sm">{exp.location}</span>
                      </div>
                      <div className="inline-block px-3 py-1 bg-green-100 text-green-700 rounded-full text-sm font-medium">
                        {exp.impact}
                      </div>
                    </div>
                    {/* Achievements */}
                    <div className="space-y-3 mb-6">
                      {exp.achievements.map((achievement, achIndex) => (
                        <div key={achIndex} className="flex items-start space-x-3">
                          <div className="w-2 h-2 bg-blue-600 rounded-full mt-2 flex-shrink-0"></div>
                          <p className="text-gray-700 leading-relaxed">
                            {achievement}
                          </p>
                        </div>
                      ))}
                    </div>

                    {/* Skills Tags */}
                    <div className="flex flex-wrap gap-2">
                      {exp.skills.map((skill, skillIndex) => (
                        <span
                          key={skillIndex}
                          className="px-3 py-1 bg-gray-100 text-gray-700 rounded-full text-sm font-medium hover:bg-gray-200 transition-colors duration-200"
                        >
                          {skill}
                        </span>
                      ))}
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
