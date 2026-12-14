// import React from "react";
// import Timeline from "../components/Timeline";
// import "./Experience.css";

// const ITEMS = [
//   {
//     title: "Full Stack Web Developer",
//     time: "June 2024 — Present",
//     place: "Kaushalyatech Solutions Pvt. Ltd.",
//     points: [
//       "Built and maintained scalable web apps with React & Spring Boot",
//       "Crafted responsive UIs with HTML, CSS & Bootstrap",
//       "Implemented secure login systems and contributed to live client projects"
//     ]
//   },
//   {
//     title: "Cloud Operation Engineer Intern",
//     time: "Jan 2023 — July 2023",
//     place: "Adenza",
//     points: [
//       "Delivered platform & infra upgrades using IaC",
//       "Monitored via DataDog; managed AWS (EC2, DynamoDB, RDS, IAM, CloudWatch)",
//       "Handled CI/CD pipelines with Jenkins and supported clients via Salesforce"
//     ]
//   }
// ];

// export default function Experience(){
//   return (
//     <section className="section container">
//       <h2>Experience</h2>
//       <p className="subtitle">Where I’ve worked</p>
//       <Timeline items={ITEMS} />
//     </section>
//   );
// }







import React from "react";
import Timeline from "../components/Timeline";
import "./Experience.css";

const ITEMS = [
  {
    title: "Software Developer",
    time: "Dec 2025 — Present",
    place: "Creative Web Solutions",
    points: [
      "Developed responsive web applications using React.js, HTML, CSS, Bootstrap, and JavaScript.",
      "Built REST APIs using Node.js and Express.js with MongoDB integration.",
      "Worked on Employee Management and Task Management Systems with role-based dashboards.",
      "Integrated APIs, fixed bugs, and maintained application functionality."
    ]
  },
  {
    title: "Full Stack Web Developer",
    time: "June 2024 — August 2025",
    place: "Kaushalyatech Solutions Pvt. Ltd.",
    points: [
      "Developed and maintained web applications using React.js and backend technologies.",
      "Created responsive user interfaces using HTML, CSS, JavaScript, and Bootstrap.",
      "Worked on application features, API integration, and database management.",
      "Contributed to live client projects and application enhancements."
    ]
  },
  {
    title: "Cloud Operations Engineer Intern",
    time: "Jan 2023 — July 2023",
    place: "Adenza",
    points: [
      "Supported cloud infrastructure and platform upgrades using Infrastructure as Code (IaC).",
      "Monitored applications using Datadog and AWS CloudWatch.",
      "Worked with AWS services including EC2, DynamoDB, RDS, and IAM.",
      "Supported CI/CD pipelines using Jenkins and handled client queries through Salesforce."
    ]
  }
];

export default function Experience() {
  return (
    <section className="section container">
      <h2>Experience</h2>
      <p className="subtitle">Where I've worked</p>
      <Timeline items={ITEMS} />
    </section>
  );
}