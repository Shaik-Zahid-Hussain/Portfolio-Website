import { Github, ExternalLink, Sparkles, Rocket, Star } from 'lucide-react';
import { Button } from '@/components/ui/button';

const Projects = () => {
  const projects = [
    {
      title: 'AI-Resume-Analyzer',
      description: 'An AI-powered resume analyzer that helps optimize resumes for job applications, providing feedback and suggestions for improvement.',
      techStack: ['Python', 'Streamlit', 'AI/ML', 'Natural Language Processing'],
      githubUrl: 'https://github.com/Shaik-Zahid-Hussain/Ai-Resume-Analyzer.git',
      liveUrl: 'https://ai-resume-analyzer-f7jw.vercel.app/',
      gradient: 'from-blue-500 to-purple-600',
      imageUrl: '/ai resume.png',
      showGradient: false,
      featured: true
    },
    {
      title: 'Weather Application',
      description: 'Interactive weather app with real-time data fetching from APIs, location-based forecasts, and responsive design.',
      techStack: ['Python', 'APIs', 'Tkinter', 'JSON', 'Weather APIs'],
      githubUrl: 'https://github.com/Shaik-Zahid-Hussain/weather-application-.git',
      liveUrl: 'https://weather-application-3j46.onrender.com/',
      gradient: 'from-green-500 to-blue-500',
      imageUrl: '/weather_application.jpg',
      showGradient: false,
      featured: true
    },
    {
      title: 'E-commerce Sales Analysis',
      description: 'Comprehensive data analysis platform using PySpark for processing large-scale e-commerce data and generating insights.',
      techStack: ['PySpark', 'Python', 'Data Analysis', 'Apache Spark', 'Pandas'],
      githubUrl: 'https://github.com/zahidhussain',
      liveUrl: '#',
      gradient: 'from-indigo-500 to-indigo-700',
      imageUrl: '/e-commerence.jpg',
      showGradient: true,
      featured: false
    },
    {
      title: 'Spam Mail Detection',
      description: 'Spam Mail Detection project using Python and scikit-learn; classifies emails as spam or not using CountVectorizer and a trained ML model.',
      techStack: ['Python', 'scikit-learn', 'Machine Learning', 'CountVectorizer'],
      githubUrl: 'https://github.com/Shaik-Zahid-Hussain/Spam_mail_detector.git',
      liveUrl: '#',
      gradient: 'from-yellow-400 to-red-500',
      imageUrl: '/cybersecurity-concept-collage-design.jpg',
      showGradient: true,
      featured: false
    },
    {
      title: 'Student Performance Prediction',
      description: 'Predicting student academic performance using machine learning models based on various factors like demographics, study habits, and previous grades.',
      techStack: ['Python', 'Scikit-learn', 'Pandas', 'Machine Learning', 'Data Analysis'],
      githubUrl: 'https://github.com/Shaik-Zahid-Hussain/StudentPerformancePrediction-ML.git',
      liveUrl: '#',
      gradient: 'from-purple-500 to-pink-500',
      imageUrl: '/StudentPerformancePrediction.png',
      showGradient: false,
      featured: false
    },
    {
      title: 'Object-Detection-Project',
      description: 'An Object Detection Project that uses machine learning and computer vision to identify and locate multiple objects in images or videos, providing real-time detection with bounding boxes and class labels.',
      techStack: ['Python', 'Numpy', 'PyYAML', 'Matplotlib', 'Seaborn'],
      githubUrl: 'https://github.com/Shaik-Zahid-Hussain/Object-Detection-Project.git',
      liveUrl: '#',
      gradient: 'from-purple-500 to-pink-500',
      imageUrl: '/body-temperature-coronavirus-pandemic-thermal-image.png',
      showGradient: false,
      featured: false
    }
  ];

  const liveAllowed = (title: string, liveUrl?: string) => {
    const allowed = ['AI-Resume-Analyzer', 'Weather Application'];
    return allowed.includes(title) && !!liveUrl && liveUrl !== '#';
  };

  return (
    <section id="projects" className="py-20 relative overflow-hidden">
      {/* Modern Background */}
      <div className="absolute inset-0 bg-gradient-to-br from-slate-50 via-blue-50/30 to-purple-50/30"></div>
      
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
                  {project.imageUrl ? (
                    <img
                      src={project.imageUrl}
                      alt={project.title}
                      className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                    />
                  ) : (
                    <div className={`w-full h-full bg-gradient-to-br ${project.gradient} group-hover:scale-110 transition-transform duration-500`} />
                  )}

                  {project.showGradient !== false && (
                    <div className={`absolute inset-0 bg-gradient-to-br ${project.gradient} opacity-40`} />
                  )}

                  <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent" />

                  <div className="absolute bottom-6 left-6 right-6">
                    <h3 className="text-2xl font-bold text-white drop-shadow-lg mb-2">{project.title}</h3>
                  </div>
                </div>

                {/* Enhanced Project Content */}
                <div className="p-8">
                  <p className="text-gray-700 mb-6 leading-relaxed text-sm">{project.description}</p>

                  {/* Enhanced Tech Stack */}
                  <div className="mb-8">
                    <h4 className="text-sm font-bold text-gray-800 mb-4 flex items-center">
                      <div className="w-2 h-2 bg-blue-500 rounded-full mr-2"></div>
                      Tech Stack
                    </h4>
                    <div className="flex flex-wrap gap-2">
                      {project.techStack.map((tech, techIndex) => (
                        <span 
                          key={techIndex} 
                          className="px-3 py-1.5 bg-gradient-to-r from-blue-100 to-purple-100 text-blue-700 text-xs font-medium rounded-full hover:from-blue-200 hover:to-purple-200 transition-colors"
                        >
                          {tech}
                        </span>
                      ))}
                    </div>
                  </div>

                  {/* Enhanced Project Links */}
                  <div className="flex gap-3">
                    <Button
                      size="sm"
                      className="flex-1 bg-gradient-to-r from-gray-800 to-gray-900 hover:from-gray-900 hover:to-black text-white shadow-lg hover:shadow-xl transition-all duration-300"
                      onClick={() => window.open(project.githubUrl, '_blank')}
                    >
                      <Github className="w-4 h-4 mr-2" />
                      Code
                    </Button>

                    {liveAllowed(project.title, project.liveUrl) && (
                      <Button
                        size="sm"
                        className="flex-1 bg-gradient-to-r from-blue-500 to-purple-600 hover:from-blue-600 hover:to-purple-700 text-white shadow-lg hover:shadow-xl transition-all duration-300"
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
