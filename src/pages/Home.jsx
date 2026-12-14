import React from "react";
import Hero from "../components/Hero";
import "./Home.css";

export default function Home(){
  return (
    <main className="home">
      <Hero />
      <section className="section container">
        <div className="grid grid-2">
          <div className="card">
            <h3>Objective</h3>
            <div className="hr"></div>
            <p>
           MERN Stack Developer with 2 years of experience designing and delivering responsive web applications and RESTful APIs 
using React.js, Node.js, Express.js, MongoDB and MySQL. Skilled in end-to-end feature delivery: building reusable UI 
components, developing secure authentication and role-based dashboards, integrating frontend applications with backend 
APIs, and testing, debugging and collaborating through GitHub. Background in cloud operations (AWS, Datadog, 
CloudWatch) and strong experience working with cross-functional teams to deliver scalable software solutions. 
            </p>
          </div>
          <div className="card">
            <h3>At a glance</h3>
            <div className="hr"></div>
            <ul>
              <li>Location: Pune, India</li>
              <li>Phone: 8080666456</li>
              <li>Email: snehalkandekar123@gmail.com</li>
              <li>LinkedIn:  https://www.linkedin.com/in/snehal-kandekar-49735521b/</li>
            </ul>
          </div>
        </div>
      </section>
    </main>
  );
}
