import React from 'react'
import "./Home.css";

const Home = () => {
  return (
    <div className="home-container">
{/* <header className="header">
<h1 className="logo">My Portfolio</h1>

</header> */}


<section className="hero" id="home">
<div className="hero-content">
<h2>Hello, I'm Babin</h2>
<p>Web Developer | Designer | Programmer</p>
<button className="btn">View My Work</button>
</div>
</section>

<section className="about" id="about">
<h2>About Me</h2>
<p>
I am a passionate developer currently building my skills in web
development. I love creating beautiful, responsive and user-friendly
websites.
</p>
</section>
</div>
);
};

export default Home
