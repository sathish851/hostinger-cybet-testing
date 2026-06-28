import "./App.css";
import Footer from "./components/Footer";
import heroImg from "./assets/cyber-hero.jpg";

function App() {
  const courses = [
    {
      title: "Ethical Hacking",
      desc: "Learn penetration testing, vulnerability assessment, and red team operations.",
    },
    {
      title: "Network Security",
      desc: "Protect networks using firewalls, IDS/IPS, and secure architectures.",
    },
    {
      title: "Cloud Security",
      desc: "Secure AWS, Azure, and Kubernetes environments from modern threats.",
    },
    {
      title: "Digital Forensics",
      desc: "Investigate cyber incidents and recover digital evidence.",
    },
  ];

  return (
    <>
      {/* Hero */}
      <section className="hero-section">
        <div className="hero-bg"></div>

        <div className="hero-content">
          <span className="hero-tag">🚀 Next Generation Learning Platform</span>

          <h1>
            Become a <span>Cyber Security Expert</span>
          </h1>

          <p>
            Master Ethical Hacking, Cloud Security, Penetration Testing, and
            Digital Forensics with industry-driven courses and hands-on labs.
          </p>

          <div className="hero-buttons">
            <button className="primary-btn">Explore Courses</button>
            <button className="secondary-btn">View Curriculum</button>
          </div>
        </div>
      </section>

      {/* Courses */}
      <section className="courses">
        <h2>Popular Courses</h2>

        <div className="course-grid">
          {courses.map((course, i) => (
            <div className="course-card" key={i}>
              <h3>{course.title}</h3>
              <p>{course.desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* About */}
      <section className="about">
        <h2>Why Learn Cyber Security?</h2>

        <p>
          Cyber attacks are increasing every year. Organizations need skilled
          professionals to protect their infrastructure, applications, and
          sensitive data. Start your journey and become a cybersecurity expert.
        </p>
      </section>

      {/* CTA */}
      <section className="cta">
        <h2>Ready to Become a Cyber Security Professional?</h2>
        <button>Start Learning</button>
      </section>

      <Footer />
    </>
  );
}

export default App;