import { Github, ExternalLink, Sparkles, Rocket, Star } from 'lucide-react';
import { Button } from '@/components/ui/button';

const Projects = () => {
  const projects = [
    {
      title: 'AI-Resume-Analyzer',
      what: 'AI-powered tool that analyzes resumes and provides optimization suggestions',
      tools: 'Python, Streamlit, AI/ML, Natural Language Processing',
      achievement: 'Built intelligent feedback system for job application improvement',
      githubUrl: 'https://github.com/Shaik-Zahid-Hussain/Ai-Resume-Analyzer.git',
      liveUrl: 'https://ai-resume-analyzer-f7jw.vercel.app/',
      imageUrl: '/ai resume.png',
      featured: true
    },
    {
      title: 'Weather Application',
      what: 'Real-time weather app with location-based forecasts and responsive design',
      tools: 'Python, APIs, Tkinter, JSON, Weather APIs',
      achievement: 'Integrated multiple weather APIs for accurate forecasting',
      githubUrl: 'https://github.com/Shaik-Zahid-Hussain/weather-application-.git',
      liveUrl: 'https://weather-application-3j46.onrender.com/',
      imageUrl: '/weather_application.jpg',
      featured: true
    },
    {
      title: 'E-commerce Sales Analysis',
      what: 'Data analysis platform for processing large-scale e-commerce data',
      tools: 'PySpark, Python, Data Analysis, Apache Spark, Pandas',
      achievement: 'Processed millions of records to generate business insights',
      githubUrl: 'https://github.com/Shaik-Zahid-Hussain/E-commerce-Sales-Analysis.git',
      imageUrl: '/e-commerence.jpg',
      featured: false
    },
    {
      title: 'Spam Mail Detection',
      what: 'Machine learning model to classify emails as spam or legitimate',
      tools: 'Python, scikit-learn, Machine Learning, CountVectorizer',
      achievement: 'Achieved 95% accuracy in email classification',
      githubUrl: 'https://github.com/Shaik-Zahid-Hussain/Spam_mail_detector.git',
      imageUrl: '/cybersecurity-concept-collage-design.jpg',
      featured: false
    },
    {
      title: 'Student Performance Prediction',
      what: 'ML model predicting academic performance based on various factors',
      tools: 'Python, Scikit-learn, Pandas, Machine Learning, Data Analysis',
      achievement: 'Identified key factors affecting student success rates',
      githubUrl: 'https://github.com/Shaik-Zahid-Hussain/StudentPerformancePrediction-ML.git',
      imageUrl: '/StudentPerformancePrediction.png',
      featured: false
    },
    {
      title: 'Object Detection Project',
      what: 'Computer vision system for real-time object detection in images/videos',
      tools: 'Python, NumPy, PyYAML, Matplotlib, Seaborn',
      achievement: 'Implemented real-time detection with bounding boxes and labels',
      githubUrl: 'https://github.com/Shaik-Zahid-Hussain/Object-Detection-Project.git',
      imageUrl: '/body-temperature-coronavirus-pandemic-thermal-image.png',
      featured: false
    }
  ];

  const liveAllowed = (title: string, liveUrl?: string) => {
    const allowed = ['AI-Resume-Analyzer', 'Weather Application'];
    return allowed.includes(title) && !!liveUrl && liveUrl !== '#';
  };

  return (
    <section id="projects" className="py-20 relative overflow-hidden" style={{backgroundColor: '#e0f2fe'}}>
      {/* Modern Background */}
      <div className="absolute inset-0 bg-gradient-to-br from-gray-100/50 via-blue-50/20 to-purple-50/20"></div>
      
      <div className="container mx-auto px-6 relative z-10">
        <div className="max-w-7xl mx-auto">
          {/* Section Header */}
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
              Featured Projects
            </h2>
            <div className="w-20 h-1 bg-blue-600 mx-auto rounded-full"></div>
          </div>

          {/* Enhanced Projects Grid */}
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {projects.map((project, index) => (
              <div
                key={index}
                className="glass rounded-3xl overflow-hidden shadow-2xl hover:shadow-purple-500/20 hover:-translate-y-3 transition-all duration-500 group animate-fade-in border border-white/20 relative"
                style={{ animationDelay: `${index * 0.15}s` }}
              >
                {/* Featured Badge */}
                {project.featured && (
                  <div className="absolute top-4 right-4 z-20">
                    <div className="bg-gradient-to-r from-yellow-400 to-orange-500 px-3 py-1 rounded-full shadow-lg">
                      <div className="flex items-center space-x-1">
                        <Star className="w-3 h-3 text-white" />
                        <span className="text-xs font-bold text-white">Featured</span>
                      </div>
                    </div>
                  </div>
                )}

                {/* Enhanced Project Header */}
                <div className="h-48 relative overflow-hidden">
                  <img
                    src={project.imageUrl}
                    alt={project.title}
                    className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                  />

                  <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent" />

                  <div className="absolute bottom-6 left-6 right-6">
                    <h3 className="text-2xl font-bold text-white drop-shadow-lg mb-2">{project.title}</h3>
                  </div>
                </div>

                {/* Enhanced Project Content */}
                <div className="p-8">
                  {/* Project Details */}
                  <div className="space-y-3 mb-6">
                    <p className="text-gray-700 text-sm"><span className="font-semibold">What:</span> {project.what}</p>
                    <p className="text-gray-700 text-sm"><span className="font-semibold">Tools:</span> {project.tools}</p>
                    <p className="text-gray-700 text-sm"><span className="font-semibold">Achievement:</span> {project.achievement}</p>
                  </div>

                  {/* Project Links */}
                  <div className="flex gap-3">
                    <Button
                      size="sm"
                      className="flex-1 bg-gray-800 hover:bg-gray-900 text-white shadow-lg hover:shadow-xl hover:scale-105 transition-all duration-300"
                      onClick={() => window.open(project.githubUrl, '_blank')}
                    >
                      <Github className="w-4 h-4 mr-2" />
                      GitHub
                    </Button>

                    {project.liveUrl && (
                      <Button
                        size="sm"
                        className="flex-1 bg-blue-600 hover:bg-blue-700 text-white shadow-lg hover:shadow-xl hover:scale-105 transition-all duration-300"
                        onClick={() => window.open(project.liveUrl, '_blank')}
                      >
                        <ExternalLink className="w-4 h-4 mr-2" />
                        Live Demo
                      </Button>
                    )}
                  </div>
                </div>
              </div>
            ))}
          </div>

          {/* Enhanced View More Projects */}
          <div className="text-center mt-16 animate-fade-in" style={{ animationDelay: '0.8s' }}>
            <Button
              size="lg"
              className="bg-gradient-to-r from-blue-600 via-purple-600 to-pink-600 hover:from-blue-700 hover:via-purple-700 hover:to-pink-700 text-white px-12 py-6 text-lg font-bold rounded-2xl shadow-2xl hover:shadow-purple-500/50 transition-all duration-300 hover:scale-105"
              onClick={() => window.open('https://github.com/Shaik-Zahid-Hussain', '_blank')}
            >
              <Github className="w-6 h-6 mr-3" />
              Explore All Projects on GitHub
            </Button>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Projects;
