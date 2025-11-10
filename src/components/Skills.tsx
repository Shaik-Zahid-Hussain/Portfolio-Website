import { Code, GitBranch, LayoutGrid, Brain, BarChart3 } from 'lucide-react';

const Skills = () => {
  const skillCategories = [
    {
      title: 'Programming Languages',
      icon: Code,
      skills: [
        { name: 'Python', logo: '/python logo.png' },
        { name: 'SQL', logo: '/mssql logo.png' },
        { name: 'JavaScript', logo: '/-js.png' }
      ]
    },
    {
      title: 'Tools/Platforms',
      icon: GitBranch,
      skills: [
        { name: 'Git', logo: '/git.png' },
        { name: 'GitHub', logo: '/github.png' },
        { name: 'MS Word', logo: '/ms-office.png' },
        { name: 'MS Excel', logo: '/ms-office.png' },
        { name: 'Jupyter Notebook', logo: '/jupyter logo.png' },
        { name: 'VS Code', logo: '/visual-studio-code-seeklogo.png' }
      ]
    },
    {
      title: 'Machine Learning',
      icon: Brain,
      skills: [
        { name: 'Regression', logo: '/python logo.png' },
        { name: 'Classification', logo: '/python logo.png' },
        { name: 'Model Evaluation', logo: '/python logo.png' }
      ]
    },
    {
      title: 'Data Analysis & Visualization',
      icon: BarChart3,
      skills: [
        { name: 'NumPy', logo: '/python logo.png' },
        { name: 'Pandas', logo: '/python logo.png' },
        { name: 'Matplotlib', logo: '/python logo.png' },
        { name: 'Seaborn', logo: '/python logo.png' }
      ]
    }
  ];

  return (
    <section id="skills" className="py-20" style={{backgroundColor: '#e0f2fe'}}>
      <div className="container mx-auto px-6">
        <div className="max-w-6xl mx-auto">
          {/* Section Header */}
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
              My Skills
            </h2>
            <div className="w-20 h-1 bg-blue-600 mx-auto rounded-full"></div>
          </div>

          {/* Skills Grid */}
          <div className="grid lg:grid-cols-2 xl:grid-cols-4 gap-8">
            {skillCategories.map((category, categoryIndex) => (
              <div
                key={categoryIndex}
                className="bg-white rounded-lg shadow-md p-8 hover:shadow-lg transition-shadow duration-300"
              >
                {/* Category Header */}
                <div className="text-center mb-8">
                  <div className="bg-blue-600 p-4 rounded-lg w-fit mx-auto mb-4">
                    <category.icon className="w-8 h-8 text-white" />
                  </div>
                  <h3 className="text-2xl font-bold text-gray-900">
                    {category.title}
                  </h3>
                </div>

                {/* Skills Grid */}
                <div className="grid grid-cols-2 gap-4">
                  {category.skills.map((skill, skillIndex) => (
                    <div
                      key={skillIndex}
                      className="bg-gray-50 p-4 rounded-lg hover:bg-gray-100 hover:scale-105 transition-all duration-300 text-center"
                    >
                      <div className="flex flex-col items-center space-y-3">
                        <div className="w-12 h-12 flex items-center justify-center bg-white rounded-lg shadow-sm">
                          <img
                            src={skill.logo}
                            alt={`${skill.name} Logo`}
                            className="w-8 h-8 object-contain"
                          />
                        </div>
                        <span className="text-sm font-medium text-gray-800">{skill.name}</span>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default Skills;
