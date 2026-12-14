import React from "react";
import "./ProjectCard.css";
export default function ProjectCard({title, stack, points, link}){
  return (
    <article className="project-card card">
      <div className="pc-head">
        <h3>{title}</h3>
        {link && <a href={link} target="_blank" rel="noreferrer" className="btn">Live</a>}
      </div>
      <div className="tags">{stack?.map(s => <span key={s} className="tag">{s}</span>)}</div>
      <ul className="pc-list">
        {points?.map((p,i) => <li key={i}>{p}</li>)}
      </ul>
    </article>
  );
}
