import React from "react";
import "./Footer.css";
export default function Footer(){
  return (
    <footer className="footer">
      <div className="container fwrap">
        <p>© {new Date().getFullYear()} Snehal Kandekar — All rights reserved.</p>
        <div className="f-links">
          <a href="mailto:snehalkandekar123@gmail.com" aria-label="Email">Email</a>
          <a href="tel:+918080666456" aria-label="Phone">Phone</a>
          <a href="https://www.linkedin.com/in/snehal-kandekar-49735521b/" target="_blank" rel="noreferrer">LinkedIn</a>
        </div>
      </div>
    </footer>
  );
}
