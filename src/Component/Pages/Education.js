import React from "react";
import "./Education.css";


const Education = () => {
const educationData = [
{
degree: "Bachelor of Computer Applications (BCA)",
institution: "Muslim Arts College Tiruvinthancode",
year: "2022 - 2025",
details: "Completed BCA with strong focus on programming, web technologies, and software development."
},
{
degree: "Higher Secondary (HSC)",
institution: "St' Marry's Higher",
year: "2019 - 2021",
details: "Completed with Computer Science as major."
},
{
degree: "SSLC",
institution: "Your School Name",
year: "2018 - 2019",
details: "Completed 10th grade with distinction."
}
];


return (
<div className="education-container">
<h1 className="title">Education</h1>
<div className="education-wrapper">
{educationData.map((edu, index) => (
<div key={index} className="education-card">
<h2>{edu.degree}</h2>
<h3>{edu.institution}</h3>
<span className="year">{edu.year}</span>
<p>{edu.details}</p>
</div>
))}
</div>
</div>
);
};
export default Education;