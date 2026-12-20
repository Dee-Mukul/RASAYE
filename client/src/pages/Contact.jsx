import React from "react";
import { useState } from "react";
import { ArrowUpRight, Mail, MapPin } from "lucide-react";
const API = import.meta.env.VITE_API_URL || "http://localhost:5000/api";
export default function Contact() {
  const [form, setForm] = useState({
      name: "",
      email: "",
      subject: "",
      message: "",
    }),
    [status, setStatus] = useState("");
  const update = (e) => setForm({ ...form, [e.target.name]: e.target.value });
  const submit = async (e) => {
    e.preventDefault();
    setStatus("Sending…");
    try {
      const r = await fetch(`${API}/enquiries`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(form),
      });
      const data = await r.json();
      if (!r.ok) throw new Error(data.message);
      setStatus(data.message);
      setForm({ name: "", email: "", subject: "", message: "" });
    } catch (e) {
      setStatus(`${e.message}. Make sure the API and MongoDB are running.`);
    }
  };
  return (
    <main className="contact-page section-pad">
      <div className="contact-intro">
        <span className="eyebrow">WE'D LOVE TO HEAR FROM YOU</span>
        <h1>
          Let's start
          <br />
          <em>a conversation.</em>
        </h1>
        <p>
          Questions about a fragrance, an order, or simply want to say hello?
          Our door is always open.
        </p>
        <div className="contact-method">
          <Mail />
          <div>
            <b>Write to us</b>
            <a href="mailto:hello@rasaye.com">hello@rasaye.com</a>
          </div>
        </div>
        <div className="contact-method">
          <MapPin />
          <div>
            <b>Our roots</b>
            <span>Made with feeling, in India.</span>
          </div>
        </div>
      </div>
      <form className="contact-form" onSubmit={submit}>
        <label>
          Your name
          <input
            required
            name="name"
            value={form.name}
            onChange={update}
            placeholder="How should we call you?"
          />
        </label>
        <label>
          Email address
          <input
            required
            type="email"
            name="email"
            value={form.email}
            onChange={update}
            placeholder="you@example.com"
          />
        </label>
        <label>
          Subject <span className="optional">(optional)</span>
          <input
            name="subject"
            value={form.subject}
            onChange={update}
            placeholder="What's on your mind?"
          />
        </label>
        <label>
          Your message
          <textarea
            required
            rows="5"
            name="message"
            value={form.message}
            onChange={update}
            placeholder="Tell us a little more…"
          />
        </label>
        <button className="button button-dark" type="submit">
          Send your message <ArrowUpRight size={16} />
        </button>
        {status && (
          <p className="form-status" role="status">
            {status}
          </p>
        )}
      </form>
    </main>
  );
}
