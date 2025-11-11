import { Github, ExternalLink } from 'lucide-react';
import { Button } from '@/components/ui/button';

const Projects = () => {
  const projects = [
    {
      title: 'Movie Ratings Analysis using PySpark',
      description: 'Comprehensive analysis of over 1 million movie ratings to identify top-rated genres, user preferences, and movie trends. This project demonstrates big data processing capabilities and advanced analytics using Apache Spark.',
      techStack: ['PySpark', 'Python', 'Apache Spark', 'Pandas', 'Matplotlib', 'Jupyter Notebook'],
      working: 'Processed large-scale movie datasets, performed data cleaning and transformation, implemented distributed computing for performance optimization, created visualizations for insights, and analyzed user rating patterns across different genres.',
      githubUrl: 'https://github.com/shaikzahidhussain5/movie-analysis',
      imageUrl: '/e-commerence.jpg'
    },
    {
      title: 'Weather Application',
      description: 'Real-time weather application that displays current weather conditions, forecasts, and location-based weather data using OpenWeather API. Features responsive design and interactive user interface.',
      techStack: ['Python', 'HTML', 'CSS', 'JavaScript', 'OpenWeather API', 'Flask'],
      working: 'Integrated OpenWeather API for real-time data fetching, implemented responsive frontend with HTML/CSS/JavaScript, created Python backend with Flask, added location-based weather search, and deployed with error handling and data validation.',
      githubUrl: 'https://github.com/Shaik-Zahid-Hussain/weather-application-.git',
      liveUrl: 'https://weather-application-3j46.onrender.com/',
      imageUrl: '/weather_application.jpg'
    },
    {
      title: 'AI-Powered Resume Analyzer & Job Matcher',
      description: 'Intelligent system that analyzes resumes and matches them with job descriptions using natural language processing. Provides detailed feedback and compatibility scores for job applications.',
      techStack: ['Flask', 'SpaCy', 'Python', 'NLP', 'Machine Learning', 'HTML/CSS'],
      working: 'Built NLP pipeline using SpaCy for text processing, implemented resume parsing and keyword extraction, created job matching algorithm with similarity scoring, developed web interface with Flask, and integrated feedback system for resume optimization.',
      githubUrl: 'https://github.com/Shaik-Zahid-Hussain/AI-Powered-Resume-Analyzer-Job-Matcher.git',
      imageUrl: '/ai resume.png'
    },
    {
      title: 'Spam Mail Detection System',
      description: 'Machine learning model for email classification that identifies spam emails with high accuracy using advanced text processing and classification algorithms.',
      techStack: ['Python', 'scikit-learn', 'CountVectorizer', 'Machine Learning', 'Pandas', 'NumPy'],
      working: 'Preprocessed email datasets with text cleaning and tokenization, implemented CountVectorizer for feature extraction, trained multiple ML models (Naive Bayes, SVM, Random Forest), performed model evaluation and hyperparameter tuning, achieved 95% accuracy in spam detection.',
      githubUrl: 'https://github.com/Shaik-Zahid-Hussain/Spam_mail_detector.git',
      imageUrl: '/cybersecurity-concept-collage-design.jpg'
    },
    {
      title: 'Student Performance Prediction',
      description: 'Predictive analytics system that forecasts student academic performance based on various demographic, academic, and behavioral factors using machine learning techniques.',
      techStack: ['Python', 'Scikit-learn', 'Pandas', 'Matplotlib', 'Seaborn', 'Machine Learning'],
      working: 'Collected and preprocessed student data with feature engineering, performed exploratory data analysis to identify key performance indicators, implemented multiple regression and classification models, conducted statistical analysis to find factors affecting student success, and created visualizations for insights presentation.',
      githubUrl: 'https://github.com/Shaik-Zahid-Hussain/StudentPerformancePrediction-ML.git',
      imageUrl: '/StudentPerformancePrediction.png'
    },
    {
      title: 'Real-time Object Detection System',
      description: 'Computer vision application that detects and identifies multiple objects in images and videos with real-time processing capabilities and bounding box visualization.',
      techStack: ['Python', 'OpenCV', 'NumPy', 'PyYAML', 'Matplotlib', 'Deep Learning'],
      working: 'Implemented pre-trained deep learning models for object detection, developed real-time video processing pipeline, created bounding box visualization system, optimized performance for real-time detection, and integrated multiple object class recognition with confidence scoring.',
      githubUrl: 'https://github.com/Shaik-Zahid-Hussain/Object-Detection-Project.git',
      imageUrl: '/body-temperature-coronavirus-pandemic-thermal-image.png'
    }
  ];

  return (
    <section id="projects" className="py-20" style={{backgroundColor: '#e0f2fe'}}>
      <div className="container mx-auto px-6">
        <div className="max-w-7xl mx-auto">
          {/* Section Header */}
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
              Featured Projects
            </h2>
            <div className="w-20 h-1 bg-blue-600 mx-auto rounded-full"></div>
          </div>

          {/* Projects Grid */}
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {projects.map((project, index) => (
              <div key={index} className="bg-white rounded-lg overflow-hidden shadow-md hover:shadow-lg transition-shadow duration-300">
                {/* Project Header */}
                <div className="h-48 relative overflow-hidden">
                  <img
                    src={project.imageUrl}
                    alt={project.title}
                    className="w-full h-full object-cover hover:scale-105 transition-transform duration-300"
                  />
                </div>

                {/* Project Content */}
                <div className="p-6">
                  <h3 className="text-xl font-bold text-gray-900 mb-3">{project.title}</h3>
                  
                  {/* Project Details */}
                  <div className="space-y-4 mb-6">
                    <div>
                      <h4 className="font-semibold text-gray-800 mb-2">About Project:</h4>
                      <p className="text-gray-700 text-sm leading-relaxed">{project.description}</p>
                    </div>
                    <div>
                      <h4 className="font-semibold text-gray-800 mb-2">Tech Stack:</h4>
                      <div className="flex flex-wrap gap-2">
                        {project.techStack.map((tech, techIndex) => (
                          <span 
                            key={techIndex} 
                            className="px-2 py-1 bg-blue-100 text-blue-700 text-xs rounded-full"
                          >
                            {tech}
                          </span>
                        ))}
                      </div>
                    </div>
                    <div>
                      <h4 className="font-semibold text-gray-800 mb-2">Working:</h4>
                      <p className="text-gray-700 text-sm leading-relaxed">{project.working}</p>
                    </div>
                  </div>

                  {/* Project Links */}
                  <div className="flex gap-3">
                    <Button
                      size="sm"
                      className="flex-1 bg-gray-800 hover:bg-gray-900 text-white transition-colors duration-200"
                      onClick={() => window.open(project.githubUrl, '_blank')}
                    >
                      <Github className="w-4 h-4 mr-2" />
                      GitHub
                    </Button>

                    {project.liveUrl && (
                      <Button
                        size="sm"
                        className="flex-1 bg-blue-600 hover:bg-blue-700 text-white transition-colors duration-200"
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

          {/* View More Projects */}
          <div className="text-center mt-16">
            <Button
              size="lg"
              className="bg-blue-600 hover:bg-blue-700 text-white px-8 py-3 text-lg font-medium transition-colors duration-200"
              onClick={() => window.open('https://github.com/Shaik-Zahid-Hussain', '_blank')}
            >
              <Github className="w-5 h-5 mr-2" />
              Explore All Projects on GitHub
            </Button>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Projects;
