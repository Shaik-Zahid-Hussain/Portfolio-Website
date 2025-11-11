import { User, Calendar, MapPin, Code, Database, Brain, Target, Award, GraduationCap, TrendingUp, Users } from 'lucide-react';

const About = () => {
  const highlights = [
    {
      icon: Target,
      title: 'Focus Area',
      description: 'AI/ML Engineering & Data Analytics'
    },
    {
      icon: TrendingUp,
      title: 'Experience',
      description: '6 months in Python development'
    },
    {
      icon: Users,
      title: 'Projects',
      description: '6+ Real-world Applications Built'
    },
    {
      icon: Award,
      title: 'Achievement',
      description: '95% Model Accuracy in ML Projects'
    }
  ];

  const strengths = [
    { icon: Code, title: 'Programming', description: 'Python, SQL, JavaScript' },
    { icon: Database, title: 'Data Engineering', description: 'PySpark, ETL, Analytics' },
    { icon: Brain, title: 'Machine Learning', description: 'ML Models, NLP, AI' },
    { icon: GraduationCap, title: 'Continuous Learning', description: 'Always Improving' },
  ];

  return (
    <section id="about" className="py-20" style={{backgroundColor: '#e0f2fe'}}>
      <div className="container mx-auto px-6">
        <div className="max-w-6xl mx-auto">
          {/* Section Header */}
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
              About Me
            </h2>
            <div className="w-20 h-1 bg-blue-600 mx-auto rounded-full"></div>
          </div>

          {/* Professional Summary */}
          <div className="text-center mb-12">
            <h3 className="text-2xl font-bold text-gray-900 mb-6">
              AI & ML Engineer
            </h3>
            <p className="text-lg text-gray-700 max-w-4xl mx-auto leading-relaxed">
              Recent B.Tech Computer Science graduate specializing in AI/ML Engineering and Data Analytics. 
              Experienced in building scalable data solutions using Python, PySpark, and modern ML frameworks. 
              Passionate about transforming complex datasets into actionable business insights through innovative solutions.
            </p>
          </div>

          {/* Key Highlights */}
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6 mb-16">
            {highlights.map((item, index) => (
              <div
                key={index}
                className="bg-white p-6 rounded-lg shadow-md hover:shadow-lg transition-shadow duration-300 text-center"
              >
                <div className="bg-blue-100 p-3 rounded-full w-fit mx-auto mb-4">
                  <item.icon className="w-6 h-6 text-blue-600" />
                </div>
                <h4 className="font-semibold text-gray-900 mb-2">{item.title}</h4>
                <p className="text-gray-600 text-sm">{item.description}</p>
              </div>
            ))}
          </div>

          <div className="grid lg:grid-cols-2 gap-16 items-start">
            {/* Detailed About */}
            <div>
              <div className="mb-8">
                <h4 className="text-xl font-bold text-gray-900 mb-4">
                  My Journey
                </h4>
                <p className="text-gray-700 leading-relaxed mb-4">
                  Through multiple internships and personal projects, I've developed expertise in <span className="font-semibold text-blue-600">machine learning model development, data pipeline creation, and full-stack web applications</span>. I'm particularly interested in leveraging big data technologies to solve complex business problems.
                </p>
                <p className="text-gray-700 leading-relaxed">
                  My experience spans from building real-time weather applications to developing ML models with 95% accuracy for spam detection and student performance prediction.
                </p>
              </div>

              {/* Personal Info */}
              <div className="bg-white p-6 rounded-lg shadow-sm">
                <h4 className="text-lg font-semibold text-gray-900 mb-4">Personal Information</h4>
                <div className="space-y-3">
                  <div className="flex items-center space-x-3">
                    <User className="w-5 h-5 text-blue-600" />
                    <div>
                      <span className="text-sm text-gray-500">Full Name</span>
                      <p className="font-semibold text-gray-900">Shaik Zahid Hussain</p>
                    </div>
                  </div>
                  <div className="flex items-center space-x-3">
                    <Calendar className="w-5 h-5 text-blue-600" />
                    <div>
                      <span className="text-sm text-gray-500">Age</span>
                      <p className="font-semibold text-gray-900">23 Years</p>
                    </div>
                  </div>
                  <div className="flex items-center space-x-3">
                    <MapPin className="w-5 h-5 text-blue-600" />
                    <div>
                      <span className="text-sm text-gray-500">Location</span>
                      <p className="font-semibold text-gray-900">Andhra Pradesh, India</p>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* Core Strengths */}
            <div>
              <div className="mb-8">
                <h4 className="text-xl font-bold text-gray-900 mb-4">
                  Core Strengths
                </h4>
              </div>
              
              <div className="grid grid-cols-1 gap-4">
                {strengths.map((strength, index) => (
                  <div
                    key={strength.title}
                    className="bg-white p-6 rounded-lg shadow-sm hover:shadow-md transition-shadow duration-200"
                  >
                    <div className="flex items-start space-x-4">
                      <div className="bg-blue-600 p-3 rounded-lg flex-shrink-0">
                        <strength.icon className="w-5 h-5 text-white" />
                      </div>
                      <div>
                        <h5 className="text-lg font-semibold text-gray-900 mb-1">
                          {strength.title}
                        </h5>
                        <p className="text-sm text-gray-600">{strength.description}</p>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;
