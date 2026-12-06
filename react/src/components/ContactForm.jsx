import React, { useState } from "react";
import emailjs from "emailjs-com";

const SERVICE_OPTIONS = [
  "Website or web app",
  "Interface design",
  "Online store",
  "Brand and graphics",
  "Something else",
];

const initialForm = { name: "", email: "", service: "", message: "", website: "" };

export default function ContactForm() {
  const [form, setForm] = useState(initialForm);
  const [status, setStatus] = useState("idle");
  const [errorMsg, setErrorMsg] = useState("");

  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    // Hidden field: real visitors never fill it, bots do.
    if (form.website) {
      setStatus("success");
      setForm(initialForm);
      return;
    }
    if (!form.name.trim() || !form.email.trim() || !form.message.trim()) {
      setStatus("error");
      setErrorMsg("Fill in your name, email and a few lines about the project.");
      return;
    }
    if (!form.service) {
      setStatus("error");
      setErrorMsg("Choose what you need, so I know where to start.");
      return;
    }

    setStatus("sending");
    setErrorMsg("");

    const SERVICE_ID = "service_17izr78";
    const TEMPLATE_ID = "template_2p7b588";
    const PUBLIC_KEY = "F-GytXONSKStqgc4n";

    emailjs
      .send(
        SERVICE_ID,
        TEMPLATE_ID,
        { from_name: form.name, from_email: form.email, service: form.service, message: form.message },
        PUBLIC_KEY
      )
      .then(
        () => {
          setStatus("success");
          setForm(initialForm);
        },
        (err) => {
          console.error("EmailJS error:", err);
          setStatus("error");
          setErrorMsg("The message did not send. Try again, or email rajasalman044164@gmail.com directly.");
        }
      );
  };

  if (status === "success") {
    return (
      <div className="self-center" role="status">
        <h3 className="text-3xl font-extrabold">Message sent.</h3>
        <p className="mt-3 text-lg text-mist max-w-md">Thanks. I'll reply to your email within a day.</p>
        <button onClick={() => setStatus("idle")} className="btn btn--line mt-8">Send another message</button>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-7" noValidate>
      <div className="grid sm:grid-cols-2 gap-x-8 gap-y-7">
        <div>
          <label htmlFor="name" className="text-sm text-mist">Your name</label>
          <input id="name" name="name" type="text" autoComplete="name" required value={form.name} onChange={handleChange} className="field" placeholder="Ali Khan" />
        </div>
        <div>
          <label htmlFor="email" className="text-sm text-mist">Your email</label>
          <input id="email" name="email" type="email" autoComplete="email" required value={form.email} onChange={handleChange} className="field" placeholder="ali@example.com" />
        </div>
      </div>

      <div>
        <label htmlFor="service" className="text-sm text-mist">What do you need?</label>
        <select id="service" name="service" required value={form.service} onChange={handleChange} className="field">
          <option value="" disabled>Choose one</option>
          {SERVICE_OPTIONS.map((o) => <option key={o} value={o}>{o}</option>)}
        </select>
      </div>

      <div>
        <label htmlFor="message" className="text-sm text-mist">About the project</label>
        <textarea id="message" name="message" rows="4" required value={form.message} onChange={handleChange} className="field resize-none" placeholder="What are you building, and when do you need it?" />
      </div>

      {/* honeypot */}
      <div className="hidden" aria-hidden="true">
        <label>Leave this empty<input type="text" name="website" tabIndex={-1} autoComplete="off" value={form.website} onChange={handleChange} /></label>
      </div>

      <div className="flex flex-wrap items-center gap-5">
        <button type="submit" disabled={status === "sending"} className="btn btn--solid disabled:opacity-60">
          {status === "sending" ? "Sending…" : "Send message"}
        </button>
        {status === "error" && <p role="alert" className="text-chili font-semibold max-w-sm">{errorMsg}</p>}
      </div>
    </form>
  );
}
