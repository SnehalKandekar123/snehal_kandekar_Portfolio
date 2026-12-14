import React from "react";
import { Link } from "react-router-dom";
import "./Hero.css";

export default function Hero(){
  return (
    <section className="hero section">
      <div className="container grid-hero">
        <div className="hero-text card">
          <span className="badge">Full Stack Developer</span>
          <h1>Hi, I’m <span className="hl">Snehal Kandekar</span></h1>
          <p>
            I build responsive, scalable web apps with React, Spring Boot and MySQL. 
            I love turning ideas into elegant, production-ready experiences.
          </p>
          <div className="cta">
            <Link to="/projects" className="btn">View Projects</Link>
            <a className="btn btn-ghost" href="mailto:snehalkandekar123@gmail.com">Hire Me</a>
          </div>
          <ul className="quick">
            <li><span>📍</span> Hadapsar, Pune, India</li>
            <li><span>✉️</span> snehalkandekar123@gmail.com</li>
            <li><span>📱</span> 8080666456</li>
          </ul>
        </div>
        <div className="hero-card card">
          <h3>Highlights</h3>
          <div className="hr"></div>
          <ul className="bullets">
         
  <li>2+ years of hands-on experience in Full Stack Development.</li>
  <li>React.js, JavaScript, Node.js, Express.js, MongoDB, and MySQL.</li>
  <li>GitHub, AWS fundamentals, CI/CD basics, and Visual Studio Code.</li>
</ul>
          
          <div className="tags">
            <span className="tag">HTML</span><span className="tag">CSS</span><span className="tag">JavaScript</span>
            <span className="tag">React.JS</span><span className="tag">Java</span><span className="tag">MySQL</span>
            <span className="tag">Node.JS</span><span className="tag">express.JS</span><span className="tag">MongoDB</span>
            <span className="tag">Bootstrap</span><span className="tag">Github</span><span className="tag">VS Code</span>
            <span className="tag">Postman</span><span className="tag">Esclips</span>


          </div>
        </div>
      </div>
    </section>
  );
}
