import {
  FaHtml5,
  FaCss3Alt,
  FaJs,
  FaReact,
  FaGithub,
  FaPython,
  FaJava
} from "react-icons/fa"

import {
  SiMongodb,
  SiExpress,
  SiNodedotjs
} from "react-icons/si"

function Skills() {

  const skills = [
    { icon: <FaPython />, name: "Python", className: "python" },
    { icon: <FaJava />, name: "Java", className: "java" },
    { icon: <FaHtml5 />, name: "HTML", className: "html" },
    { icon: <FaCss3Alt />, name: "CSS", className: "css" },
    { icon: <FaJs />, name: "JavaScript", className: "js" },
    { icon: <FaReact />, name: "MERN", className: "mern" },
    { icon: <FaGithub />, name: "GitHub", className: "github" },
    { icon: <FaReact />, name: "Machine Learning", className: "ml" }
  ]

  return (
    <section id="skills" className="skills">
      <h2>My Skills</h2>

      <div className="skills-row">
        {skills.map((skill, index) => (
          <div key={index} className={`skill-box ${skill.className}`}>
            <div className="skill-icon">
              {skill.icon}
            </div>
            <p>{skill.name}</p>
          </div>
        ))}
      </div>
    </section>
  )
}

export default Skills
