// import React from "react";
// import ProjectCard from "../components/ProjectCard";
// import "./Projects.css";

// const DATA = [
//   {
//     title: "Lashkare Event Management",
//     stack: ["HTML","CSS","Bootstrap","JavaScript","NodeJS","Express.js","MongoDB","ReactJS"],
//     points: [
//   "	Developed responsive web pages using HTML, CSS, Bootstrap, and JavaScript. ",
//   " Designed interactive pages including Home, About Us, Gallery, and Event Details." ,
//   " Implemented hover effects and interactive gallery features to improve user engagement. ",
// 	" Integrated contact forms for customer inquiries and event bookings. ",
// 	"Organized event categories such as Weddings, Birthdays, and other events with detailed information. ",
// 	"Integrated frontend components with Spring Boot backend services. ",
// 	"Worked with MySQL for storing and managing application data. ",
// 	"Performed testing and debugging to improve application functionality and user experience."

//     ]
//   },
//   {
//     title: "Nilkanteshwar Enterprises",
//     stack: ["HTML","CSS","Bootstrap","JavaScript","Spring Boot","MySQL"],
//     points: [
//       "Service showcase website with Products, Auth, Contact",
//       "Secure login and product display, enquiry form"
//     ]
//   },
//   {
//     title: "Nexgen HR (HRMS)",
//     stack: ["HTML","CSS","Bootstrap","JavaScript","Spring Boot","MySQL"],
//     points: [
//       "Leave management, employee profiles, and reporting",
//       "Dashboards for payslips, training, policies, attendance"
//     ]
//   }
// ];

// export default function Projects(){
//   return (
//     <section className="section container">
//       <h2>Projects</h2>
//       <p className="subtitle">A selection of my work</p>
//       <div className="grid proj-grid">
//         {DATA.map(p => <ProjectCard key={p.title} {...p} />)}
//       </div>
//     </section>
//   );
// }












import React from "react";
import ProjectCard from "../components/ProjectCard";
import "./Projects.css";

const DATA = [
  {
    title: "Event Management System",
    stack: [
      "HTML",
      "CSS",
      "Bootstrap",
      "JavaScript",
      "ReactJS",
      "Node.js",
      "Express.js",
      "MongoDB",
      
    ],
    
     points: [
  "Developed responsive web pages using React.js, HTML, CSS, Bootstrap, and JavaScript.",
  "Designed interactive pages including Home, About Us, Gallery, and Event Details.",
  "Implemented event categories, interactive gallery, and contact forms for customer inquiries and bookings.",
  "Integrated React.js frontend with Node.js, Express.js, and MongoDB for backend functionality and data management."

    ]
  },
  // {
  //   title: "Nilkanteshwar Enterprises",
  //   stack: [
  //     "HTML",
  //     "CSS",
  //     "Bootstrap",
  //     "JavaScript",
  //     "Spring Boot",
  //     "MySQL"
  //   ],
  //   points: [
  //     "Developed a service showcase website with product information and contact sections.",
  //     "Implemented secure login functionality and product display features.",
  //     "Created enquiry forms to allow customers to contact the business.",
  //     "Used MySQL for storing and managing application data."
  //   ]
  // },
  // {
  //   title: "Nexgen HR (HRMS)",
  //   stack: [
  //     "HTML",
  //     "CSS",
  //     "Bootstrap",
  //     "JavaScript",
  //     "Spring Boot",
  //     "MySQL"
  //   ],
  //   points: [
  //     "Developed HRMS features for employee profiles, leave management, and reporting.",
  //     "Created dashboards for payslips, employee training, HR policies, and attendance.",
  //     "Implemented employee management features to support HR operations.",
  //     "Worked with backend services and MySQL database integration."
  //   ]
  // },
  {
    title: "Employee Management System (EMS) & Task Management System (TMS)",
    stack: [
      "React.js",
      "HTML",
      "CSS",
      "Bootstrap",
      "JavaScript",
      "Node.js",
      "Express.js",
      "MongoDB",
      "GitHub"
    ],
    points: [
      "Developed Employee and Task Management modules covering profiles, attendance, leaves, tasks, and reporting.",
      "Created role-based dashboards for Admin, HR, Manager, Team Lead, and Employees.",
      "Implemented recruitment, payroll, payslip, HR policy, training, and attendance modules.",
      "Built REST APIs using Node.js and Express.js.",
      "Performed testing, debugging, and GitHub-based collaboration."
    ]
  }
];

export default function Projects() {
  return (
    <section className="section container">
      <h2>Projects</h2>
      <p className="subtitle">A selection of my work</p>

      <div className="grid proj-grid">
        {DATA.map((project) => (
          <ProjectCard
            key={project.title}
            {...project}
          />
        ))}
      </div>
    </section>
  );
}
