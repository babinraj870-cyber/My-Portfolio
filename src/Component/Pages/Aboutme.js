import React from 'react'
import "./Aboutme.css";
import mypic from ".././Images/mypic.jpeg";

const Aboutme = () => {
  return (
    <div className="about-container" id="about">
<h2 className="about-title">About Me</h2>


<div className="about-content">
<div className="about-text">
<h3>Who Am I?</h3>
<p>
I'm Babin, a passionate and self‑motivated developer currently
building my skills in full‑stack development. I enjoy creating clean,
modern and user‑friendly web experiences.
</p>


<p>
I love working with React, JavaScript and modern UI design. My goal
is to continuously improve and become a full‑time professional
developer.
</p>


<a href="#projects" className="about-btn">View My Projects</a>
</div>


<div className="about-image">
<img src={mypic} alt="profile" />
</div>
</div>
</div>
);
};

export default Aboutme
