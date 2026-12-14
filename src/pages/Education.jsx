import React from "react";
import Timeline from "../components/Timeline";
import "./Education.css";

const ITEMS = [
  {
    title: "BE (Computer Engineering) — 86%",
    time: "2023",
    place: "SKN Sinhgad Institute of Technology & Science, Lonavala, Pune"
  },
  {
    title: "Diploma (Information Technology) — 79%",
    time: "2020",
    place: "Government Polytechnic Pune"
  }
];

export default function Education(){
  return (
    <section className="section container">
      <h2>Education</h2>
      <p className="subtitle">My academic journey</p>
      <Timeline items={ITEMS} />
    </section>
  );
}
