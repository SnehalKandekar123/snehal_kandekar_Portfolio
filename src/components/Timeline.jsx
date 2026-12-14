import React from "react";
import "./Timeline.css";
export default function Timeline({items}){
  return (
    <div className="timeline">
      {items.map((it, idx) => (
        <div className="tl-item" key={idx}>
          <div className="tl-dot"></div>
          <div className="tl-card card">
            <div className="tl-top">
              <h3>{it.title}</h3>
              <span className="tl-time">{it.time}</span>
            </div>
            <div className="tl-sub">{it.place}</div>
            {it.desc && <p className="tl-desc">{it.desc}</p>}
            {it.points && <ul className="tl-list">{it.points.map((p,i)=><li key={i}>{p}</li>)}</ul>}
          </div>
        </div>
      ))}
    </div>
  );
}
