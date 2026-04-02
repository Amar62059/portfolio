import "./styles/About.css";

const About = () => {
  return (
    <div className="about-section" id="about">
      <div className="about-me">
        <h3 className="title">About Me</h3>
        <p className="para">
          I am a BCA Student at Guru Nanak College, Dhanbad, and an enthusiastic learner
          in software development and AI. I am dedicated to solving problems through code,
          with a strong foundation in Data Structures, Algorithms, and modern web technologies.
          Passionate about building applications and exploring the world of AI automation.
        </p>
        <p className="para" style={{ marginTop: "1.5rem" }}>
          <strong>Achievements:</strong><br/>
          • Completed multiple online coding challenges on various platforms.<br/>
          • Active participant in software development communities.<br/>
          • Consistent academic performer in computer science subjects.
        </p>
      </div>
    </div>
  );
};

export default About;
