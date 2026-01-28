import { useState } from "react";
import client from "../api/client.js";
import Reveal from "./Reveal.jsx";

export default function ContactForm() {
  const [form, setForm] = useState({ full_name: "", email: "", phone: "", subject: "", message: "" });
  const [status, setStatus] = useState({ type: "", text: "" });
  const [loading, setLoading] = useState(false);

  const validate = () => {
    if (!form.full_name.trim()) return "Please enter your full name.";
    if (!form.email.match(/^[^\\s@]+@[^\\s@]+\\.[^\\s@]+$/)) return "Please enter a valid email.";
    if (!form.subject.trim()) return "Please enter a subject.";
    if (!form.message.trim()) return "Please enter a message.";
    return "";
  };

  const submit = async e => {
    e.preventDefault();
    const error = validate();
    if (error) {
      setStatus({ type: "error", text: error });
      return;
    }
    setLoading(true);
    setStatus({ type: "", text: "" });
    try {
      const res = await client.post("/contact/", form);
      if (res.data?.success) {
        setStatus({ type: "success", text: "Message received. We’ll get back to you shortly." });
        setForm({ full_name: "", email: "", phone: "", subject: "", message: "" });
      } else {
        setStatus({ type: "error", text: "Failed to send message." });
      }
    } catch (err) {
      setStatus({ type: "error", text: "Failed to send message." });
    } finally {
      setLoading(false);
    }
  };

  return (
    <Reveal>
      <form className="form" onSubmit={submit} id="contact-form">
        <div className="form-row">
          <input value={form.full_name} onChange={e => setForm({ ...form, full_name: e.target.value })} placeholder="Full Name" required />
          <input type="email" value={form.email} onChange={e => setForm({ ...form, email: e.target.value })} placeholder="Email Address" required />
        </div>
        <div className="form-row">
          <input value={form.phone} onChange={e => setForm({ ...form, phone: e.target.value })} placeholder="Phone (optional)" />
          <input value={form.subject} onChange={e => setForm({ ...form, subject: e.target.value })} placeholder="Subject" required />
        </div>
        <textarea value={form.message} onChange={e => setForm({ ...form, message: e.target.value })} placeholder="Message" rows="6" required />
        <button className="btn" type="submit" disabled={loading}>{loading ? "Sending..." : "Send Message"}</button>
        {status.text && <div className={`status ${status.type}`}>{status.text}</div>}
      </form>
    </Reveal>
  );
}
