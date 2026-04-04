import React from "react";

const Certifications = () => {
  const certifications = [
    {
      title: "Cloud Computing",
      issuer: "NPTEL",
      date: "2023",
      link: "#",
      image: "/Cloud computing-1.png",
    },
    {
      title: "Full Stack Python Development",
      issuer: "Sri Vensy Technologies",
      date: "2023",
      link: "#",
      image: "/Python full stack -1.png",
    },
    {
      title: "Python programming Internship",
      issuer: "motion cut",
      date: "2023",
      link: "#",
      image: "/Python programming intern at motioncut-1.png",
    },
    {
      title: "Frontend Web Development",
      issuer: "RenuSharma Foundation",
      date: "2023",
      link: "#",
      image: "/RenuSharma foudation intern-1.png",
    },
    {
      title: "Machine Learning",
      issuer: "Bharat Intern",
      date: "2023",
      link: "#",
      image: "/bharat intern.jpeg",
    },
    {
      title: "Java Programming",
      issuer: "Codsoft",
      date: "2023",
      link: "#",
      image: "/codsoft intern.jpeg",
    },
    {
      title: "Python Programming",
      issuer: "Sri Vensy Technologies",
      date: "2023",
      link: "#",
      image: "/sri vency.jpg",
    },
    {
      title: "Oracle Cloud Infrastructure Foundations Associate",
      issuer: "Oracle",
      date: "2024",
      link: "/Oracle gen ai certificate.pdf",
      image: "/Orcle.png",
      credentialId: "OCI-FA-2024",
    },
    {
      title: "Google Drive Certificate",
      issuer: "Google",
      date: "2023",
      link: "#",
      image: "/Screenshot_20250916_012850_Drive.jpg",
    },
    {
      title: "J.P. Morgan Software Engineering Virtual Experience",
      issuer: "J.P. Morgan",
      date: "2024",
      link: "#",
      image: "/jp morgon .png",
    },
    {
      title: "BCG X Data Science Virtual Experience",
      issuer: "BCG X",
      date: "2024",
      link: "#",
      image: "/bcgx.png",
    },
  ];

  return (
    <section id="certifications" className="section-padding section-surface">
      <div className="max-w-6xl mx-auto">
        <div className="text-center mb-14">
          <p className="eyebrow">Certifications</p>
          <h2 className="headline">Verified training and internship certificates.</h2>
        </div>

        <div className="grid gap-6 sm:grid-cols-2 xl:grid-cols-3">
          {certifications.map((cert, index) => (
            <a
              key={index}
              href={cert.link}
              target="_blank"
              rel="noopener noreferrer"
              className="group block overflow-hidden surface-card transition-transform duration-300 hover:-translate-y-1"
            >
              <div className="h-64 overflow-hidden bg-muted">
                <img
                  src={cert.image}
                  alt={`${cert.title} certificate`}
                  className="h-full w-full object-cover transition duration-500 group-hover:scale-105"
                />
              </div>
            </a>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Certifications;
