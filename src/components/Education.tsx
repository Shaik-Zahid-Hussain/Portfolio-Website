import { GraduationCap, Calendar, Award, MapPin } from 'lucide-react';

const Education = () => {
  const educationData = [
    {
      degree: 'Bachelor of Technology',
      field: 'Computer Science Engineering',
      institution: 'JNTU Anantapur',
      year: '2025',
      grade: '8.5/10',
      gradeLabel: 'CGPA',
      location: 'Anantapur'
    },
    {
      degree: 'Intermediate (XII)',
      field: 'Science',
      institution: 'Penchal Reddy High School',
      year: '2021',
      grade: '82%',
      gradeLabel: 'Percentage',
      location: 'Kadapa, Rayachoti'
    },
    {
      degree: 'Secondary School Certificate (X)',
      field: 'General',
      institution: 'Sri Raju High School',
      year: '2019',
      grade: '7.3/10',
      gradeLabel: 'CGPA',
      location: 'Kadapa, Rayachoti'
    }
  ];

  return (
    <section id="education" className="py-20 bg-white">
      <div className="container mx-auto px-6">
        <div className="max-w-4xl mx-auto">
          {/* Section Header */}
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
              Education
            </h2>
            <div className="w-20 h-1 bg-blue-600 mx-auto rounded-full"></div>
          </div>

          {/* Education Cards */}
          <div className="space-y-8">
            {educationData.map((edu, index) => (
              <div
                key={index}
                className="bg-gray-50 rounded-lg shadow-md p-8 hover:shadow-lg transition-shadow duration-300"
              >
                <div className="flex flex-col md:flex-row md:items-start space-y-6 md:space-y-0 md:space-x-8">
                  {/* Icon and Year */}
                  <div className="md:shrink-0">
                    <div className="bg-blue-600 p-4 rounded-lg w-fit mx-auto md:mx-0">
                      <GraduationCap className="w-8 h-8 text-white" />
                    </div>
                    <div className="mt-4 text-center md:text-left">
                      <div className="flex items-center justify-center md:justify-start space-x-2 text-gray-600 mb-2">
                        <Calendar className="w-4 h-4" />
                        <span className="text-sm font-medium">{edu.year}</span>
                      </div>
                      <div className="flex items-center justify-center md:justify-start space-x-2 text-gray-600">
                        <MapPin className="w-4 h-4" />
                        <span className="text-sm">{edu.location}</span>
                      </div>
                    </div>
                  </div>

                  {/* Education Details */}
                  <div className="flex-1">
                    <div className="mb-4">
                      <h3 className="text-2xl font-bold text-gray-900 mb-2">{edu.degree}</h3>
                      <p className="text-xl text-blue-600 font-semibold mb-2">{edu.field}</p>
                      <p className="text-lg text-gray-700">{edu.institution}</p>
                    </div>

                    {/* Grade */}
                    <div className="inline-flex items-center space-x-2 bg-blue-100 px-4 py-2 rounded-full">
                      <Award className="w-4 h-4 text-blue-600" />
                      <span className="text-blue-800 font-semibold">{edu.gradeLabel}: {edu.grade}</span>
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

export default Education;