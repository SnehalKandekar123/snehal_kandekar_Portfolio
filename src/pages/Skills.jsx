import React from "react";
import "./Skills.css";

const skills = [
  "HTML5","CSS3","JavaScript","ReactJs","Java","Nodejs","Express.js","MangoDB","MySQL","Bootstrap","Github","AWS Basics"
];

export default function Skills(){
  return (
    <section className="section container">
      <h2>Skills</h2>
      <p className="subtitle">Technologies I work with</p>
      <div className="grid skills-grid">
        {skills.map(s => <div key={s} className="card skill">{s}</div>)}
      </div>
    </section>
  );
}
