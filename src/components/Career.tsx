import "./styles/Career.css";

const Career = () => {
  return (
    <div className="career-section section-container">
      <div className="career-container">
        <h2>
          Education <span>&</span>
          <br /> Certifications
        </h2>
        <div className="career-info">
          <div className="career-timeline">
            <div className="career-dot"></div>
          </div>
          <div className="career-info-box">
            <div className="career-info-in">
              <div className="career-role">
                <h4>Bachelor of Computer Applications</h4>
                <h5>Guru Nanak College, Dhanbad (BBMKU)</h5>
              </div>
              <h3>Current</h3>
            </div>
            <p>
              Currently in 4th Semester with a CGPA of 7.0.
              Consistent academic performer in computer science subjects.
            </p>
          </div>
          <div className="career-info-box">
            <div className="career-info-in">
              <div className="career-role">
                <h4>Higher Secondary (12th)</h4>
                <h5>JAC Board</h5>
              </div>
              <h3>Completed</h3>
            </div>
            <p>
              Completed higher secondary education with a strong foundation in science and mathematics.
            </p>
          </div>
          <div className="career-info-box">
            <div className="career-info-in">
              <div className="career-role">
                <h4>Software Engineering Job Simulation</h4>
                <h5>Forage</h5>
              </div>
              <h3>Sept 2025</h3>
            </div>
            <p>
              Gained practical experience in Kafka, REST API development, and H2 database integration.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Career;
