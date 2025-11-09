import { Code, GitBranch, LayoutGrid } from 'lucide-react';

const Skills = () => {
  const skillCategories = [
    {
      title: 'Technical Skills',
      icon: Code,
      skills: [
        { name: 'SQL', logo: '/mssql logo.png' },
        { name: 'Python', logo: '/python logo.png' },
        { name: 'React.js', logo: '/react.png' },
        { name: 'HTML', logo: '/html logo.png' },
        { name: 'CSS', logo: '/css.png' },
        { name: 'JavaScript', logo: '/-js.png' },
        { name: 'Apache Spark', logo: '/Apache_Spark_logo..png' },
        { name: 'AWS', logo: '/icons8-aws-logo-96.png' },
        { name: 'Data Warehouse', logo: '/datawarehouse.png' },
        { name: 'Hadoop', logo: '/hadoop.png' },
      ]
    },
    {
      title: 'Development Tools',
      icon: GitBranch,
      skills: [
        { name: 'Git', logo: '/git.png' },
        { name: 'GitHub', logo: '/github.png' },
        { name: 'Databricks', logo: '/databricks.png' },
        { name: 'Microsoft Office Suite', logo: '/ms-office.png' },
      ]
    },
    {
      title: 'Development Platforms',
      icon: LayoutGrid,
      skills: [
        { name: 'PyCharm', logo: '/pycharm-seeklogo.png' },
        { name: 'Jupyter Notebook', logo: '/jupyter logo.png' },
        { name: 'Visual Studio Code', logo: '/visual-studio-code-seeklogo.png' },
        { name: 'IntelliJ IDEA', logo: '/128px-IntelliJ_IDEA_Icon.svg.png' },
      ]
    }
  ];

  return (
    <section id="skills" className="py-20 bg-gray-50">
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
          <div className="grid lg:grid-cols-3 gap-8">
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
                      className="bg-gray-50 p-4 rounded-lg hover:bg-gray-100 transition-colors duration-300 text-center"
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
