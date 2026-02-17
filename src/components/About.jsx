function About() {
  return (
    <section id="about" className="about">
      <div className="about-container">

        {/* LEFT SIDE */}
        <div className="about-left">
          <h2>About Me</h2>

          <p>
            I am a B.Tech Information Technology (3rd Year) student with a strong
            foundation in Full Stack Development and Machine Learning. I am passionate
            about building scalable web applications and exploring intelligent systems
            powered by data.
          </p>

          <p>
            Through hands-on internships, I have worked on CUDA deployment on NVIDIA
            boards and implemented secure cloud storage solutions using Virtual Private
            Cloud (VPC) and Amazon S3. These experiences strengthened my understanding
            of GPU computing, cloud infrastructure, and performance optimization.
          </p>

          <p>
            My goal is to become a highly skilled Full Stack Developer and Machine
            Learning Engineer, building scalable web applications and intelligent systems
            that create real-world impact.
          </p>
        </div>

        {/* RIGHT SIDE */}
        <div className="about-right">

          <div className="about-card">
            <h3>🎓 Education</h3>
            <p>B.Tech — Information Technology (3rd Year)</p>
          </div>

          <div className="about-card">
            <h3>💡 Core Skills</h3>
            <p>Python, Java, MERN Stack, Cloud Computing, Machine Learning</p>
          </div>

          <div className="about-card">
            <h3>🚀 Career Goal</h3>
            <p>
              To become a highly skilled Full Stack Developer and Machine Learning
              Engineer, building scalable systems and intelligent solutions.
            </p>
          </div>

        </div>

      </div>
    </section>
  )
}

export default About
