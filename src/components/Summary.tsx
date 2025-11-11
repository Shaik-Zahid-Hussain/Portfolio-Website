import { Target, TrendingUp, Users, Award } from 'lucide-react';

const Summary = () => {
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

  return (
    <section className="py-16" style={{backgroundColor: '#f8fafc'}}>
      <div className="container mx-auto px-6">
        <div className="max-w-6xl mx-auto">
          {/* Professional Summary */}
          <div className="text-center mb-12">
            <h2 className="text-2xl md:text-3xl font-bold text-gray-900 mb-6">
              Professional Summary
            </h2>
            <p className="text-lg text-gray-700 max-w-4xl mx-auto leading-relaxed">
              Recent B.Tech Computer Science graduate specializing in AI/ML Engineering and Data Analytics. 
              Experienced in building scalable data solutions using Python, PySpark, and modern ML frameworks. 
              Passionate about transforming complex datasets into actionable business insights.
            </p>
          </div>

          {/* Key Highlights */}
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {highlights.map((item, index) => (
              <div
                key={index}
                className="bg-white p-6 rounded-lg shadow-md hover:shadow-lg transition-all duration-300 hover:scale-105 text-center"
              >
                <div className="bg-blue-100 p-3 rounded-full w-fit mx-auto mb-4">
                  <item.icon className="w-6 h-6 text-blue-600" />
                </div>
                <h3 className="font-semibold text-gray-900 mb-2">{item.title}</h3>
                <p className="text-gray-600 text-sm">{item.description}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default Summary;