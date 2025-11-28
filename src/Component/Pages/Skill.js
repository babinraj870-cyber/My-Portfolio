import React from "react";
import "./Skill.css";
import { FaHtml5, FaCss3Alt, FaJs, FaReact, FaPython, FaGitAlt } from "react-icons/fa6";


export default function Skills() {
  const skills = [
    { name: "HTML", icon: <FaHtml5 /> },
    { name: "CSS", icon: <FaCss3Alt /> },
    { name: "JavaScript", icon: <FaJs /> },
    { name: "React JS", icon: <FaReact /> },
    { name: "Python", icon: <FaPython /> },
    { name: "Git & GitHub", icon: <FaGitAlt /> }
  ];

  return (
    <div className="skills-section">
      <h1 className="skills-title">My Skills</h1>

      <div className="skills-container">
        {skills.map((skill, index) => (
          <div className="skill-card" key={index}>
            <div className="skill-icon">{skill.icon}</div>
            <p className="skill-name">{skill.name}</p>
          </div>
        ))}
      </div>
    </div>
  );
}
