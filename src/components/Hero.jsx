import { FaLinkedin, FaGithub } from "react-icons/fa";
import profile from "../assets/profile.jpg";

function Hero() {
  return (
    <section id="home" className="hero">
      <div className="hero-container">

        {/* LEFT SIDE */}
        <div className="hero-text">

          <h1>
            S. Ramya
          </h1>

          <h2 className="hero-role">
            MERN Stack Developer
          </h2>

          <p className="hero-description">
            I build responsive and scalable web applications using
            React and modern JavaScript. Passionate about clean UI,
            performance and real-world problem solving.
          </p>

          <div className="hero-buttons">
            <a href="#projects" className="btn-primary">View Projects</a>
            <a href="#contact" className="btn-outline">Contact</a>

          </div>

          <div className="hero-socials">
            <a
              href="https://www.linkedin.com/in/ramya-sathish-89b937383/"
              target="_blank"
              rel="noopener noreferrer"
            >
              <FaLinkedin />
            </a>

            <a
              href="https://www.github.com/RamyaSathish-rgv"
              target="_blank"
              rel="noopener noreferrer"
            >
              <FaGithub />
            </a>
          </div>

        </div>

        {/* RIGHT SIDE */}
        <div className="hero-image">
          <div className="image-wrapper">
            <img src={profile} alt="Ramya Profile" />
          </div>
        </div>


      </div>
    </section>
  );
}

export default Hero;
