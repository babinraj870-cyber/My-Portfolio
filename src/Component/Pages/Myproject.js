import React from 'react'
import"./Myproject.css";

const Myproject = () => {
    const projectList = [
{
title: "Portfolio Website",
description: "A personal portfolio built using React and modern UI design.",
link: "#",
},
{
title: "Todo App",
description: "A simple and clean todo app with React hooks and localStorage.",
link: "#",
},
{
title: "Weather App",
description: "Real-time weather details using API integration.",
link: "#",
},
];
  return (
    <div className="projects-container" id="projects">
<h2 className="projects-title">My Projects</h2>


<div className="project-grid">
{projectList.map((project, index) => (
<div className="project-card" key={index}>
<h3>{project.title}</h3>
<p>{project.description}</p>
<a href={project.link} className="project-btn" target="_blank">
View Project
</a>
</div>
))}
</div>
</div>
  )
}

export default Myproject
