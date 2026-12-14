
import React from "react";
import { useState } from "react";
import "./Contact.css";

export default function Contact(){
  const [form, setForm] = useState({name:"", email:"", phone:"", message:""});
  const [sent, setSent] = useState(false);
  const change = e => setForm({...form, [e.target.name]: e.target.value});
  const submit = e => { e.preventDefault(); setSent(true); };

  return (
    <section className="section container">
      <h2>Contact</h2>
      <p className="subtitle">Let’s build something great together</p>
      {!sent ? (
        <form className="card contact-form" onSubmit={submit}>
          <div className="row">
            <label>Name</label>
            <input name="name" value={form.name} onChange={change} required />
          </div>
          <div className="row">
            <label>Email</label>
            <input name="email" type="email" value={form.email} onChange={change} required />
          </div>
          <div className="row">
            <label>Phone</label>
            <input name="phone" value={form.phone} onChange={change} />
          </div>
          <div className="row">
            <label>Message</label>
            <textarea name="message" rows="4" value={form.message} onChange={change} required />
          </div>
          <button className="btn" type="submit">Send Message</button>
        </form>
      ) : (
        <div className="card">
          <h3>Thank you!</h3>
          <p>Your message has been captured (demo). I’ll get back to you soon.</p>
        </div>
      )}
    </section>
  );
}
