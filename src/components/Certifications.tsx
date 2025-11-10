const Certifications = () => {
  const certifications = [
    {
      title: 'Cloud Computing',
      issuer: 'NPTEL',
      image: '/Cloud computing-1.png',
    },
    {
      title: 'Full Stack Python Development',
      issuer: 'Sri Vensy Technologies',
      image: '/Python full stack -1.png',
    },
    {
      title: 'Python programming Internship',
      issuer: 'motion cut',
      image: '/Python programming intern at motioncut-1.png',
    },
    {
      title: 'Frontend Web Development',
      issuer: 'RenuSharma Foundation',
      image: '/RenuSharma foudation intern-1.png',
    },
    {
      title: 'Machine Learning',
      issuer: 'Bharat Intern',
      image: '/bharat intern.jpeg'
    },
    {
      title: 'java programming',
      issuer: 'codsoft',
      image: '/codsoft intern.jpeg'
    },
    {
      title: 'python programming',
      issuer: 'sri vency technologies',
      image: '/sri vency.jpg'
    },
    {
      title: 'Oracle Cloud Infrastructure Foundations Associate',
      issuer: 'Oracle',
      image: '/Orcle.png',
      link: '/Oracle gen ai certificate.pdf'
    },
    {
      title: 'Google Drive Certificate',
      issuer: 'Google',
      image: '/Screenshot_20250916_012850_Drive.jpg'
    },
    {
      title: 'J.P. Morgan Software Engineering Virtual Experience',
      issuer: 'J.P. Morgan',
      image: '/jp morgon .png'
    },
    {
      title: 'BCG X Data Science Virtual Experience',
      issuer: 'BCG X',
      image: '/bcgx.png'
    },
  ];

  return (
    <section id="certifications" className="py-20" style={{backgroundColor: '#e0f2fe'}}>
      <div className="container mx-auto px-6">
        <div className="max-w-7xl mx-auto">
          {/* Section Header */}
          <div className="text-center mb-16 animate-fade-in">
            <h2 className="text-4xl md:text-5xl font-bold mb-6">
              My <span className="gradient-text">Certifications</span>
            </h2>
            <div className="w-24 h-1 bg-gradient-primary mx-auto rounded-full"></div>
          </div>

          {/* Certifications Grid */}
          <div className="grid md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
            {certifications.map((cert, index) => (
              <div
                key={index}
                className="glass rounded-lg card-shadow hover-lift animate-fade-in overflow-hidden group hover:scale-105 hover:shadow-xl transition-all duration-300"
                style={{ animationDelay: `${index * 0.1}s` }}
              >
                <div className="overflow-hidden">
                  <img
                    src={cert.image}
                    alt={cert.title}
                    className="w-full h-auto object-cover transform group-hover:scale-105 transition-transform duration-300"
                  />
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default Certifications;
