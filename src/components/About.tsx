import { User, Calendar, MapPin, Trophy, Brain, HeartHandshake, Lightbulb, Gamepad2, Sparkles } from 'lucide-react';

const About = () => {
  const qualities = [
    { icon: Sparkles, title: 'Creative' },
    { icon: Trophy, title: 'Winner' },
    { icon: Brain, title: 'Smart' },
    { icon: HeartHandshake, title: 'Helper' },
    { icon: Lightbulb, title: 'Intelligent' },
    { icon: Gamepad2, title: 'Gamer' },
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

          <div className="grid lg:grid-cols-2 gap-16 items-start">
            {/* About Text */}
            <div>
              <div className="mb-8">
                <h3 className="text-2xl font-bold text-gray-900 mb-6">
                  Welcome to my portfolio!
                </h3>
                <p className="text-lg text-gray-700 leading-relaxed mb-6">
                  I recently completed my <span className="font-semibold text-blue-600">B.Tech in Computer Science Engineering</span> and I'm passionate about AI, Machine Learning, and Data Engineering. I enjoy learning and building projects with <span className="font-semibold text-blue-600">Python, PySpark, and SQL</span>, turning complex data into meaningful insights that solve real-world problems.
                </p>
              </div>

              {/* Personal Info */}
              <div className="space-y-4">
                <div className="flex items-center space-x-3">
                  <User className="w-5 h-5 text-blue-600" />
                  <div>
                    <span className="text-sm text-gray-500">Name</span>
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
                    <span className="text-sm text-gray-500">Hometown</span>
                    <p className="font-semibold text-gray-900"> Andhra Pradesh , India</p>
                  </div>
                </div>
              </div>
            </div>

            {/* Qualities Grid */}
            <div>
              <div className="mb-8">
                <h3 className="text-2xl font-bold text-gray-900 mb-6">
                  My Qualities
                </h3>
              </div>
              
              <div className="grid grid-cols-2 md:grid-cols-3 gap-6">
                {qualities.map((quality, index) => (
                  <div
                    key={quality.title}
                    className="bg-gray-50 p-6 rounded-lg text-center hover:bg-gray-100 hover:scale-105 hover:shadow-lg transition-all duration-300"
                  >
                    <div className="flex flex-col items-center space-y-3">
                      <div className="bg-blue-600 p-4 rounded-full">
                        <quality.icon className="w-6 h-6 text-white" />
                      </div>
                      <h4 className="text-lg font-semibold text-gray-900">
                        {quality.title}
                      </h4>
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
