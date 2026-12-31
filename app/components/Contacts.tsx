"use client";

import { ChangeEvent, FormEvent, useState } from "react";

const links = [
  { href: "mailto:riyazmaind@gmail.com?subject=Portfolio%20contact", label: "riyazmaind@gmail.com" },
  { href: "https://www.linkedin.com/in/riyaz-maind-66a108250/", label: "LinkedIn" },
  { href: "https://github.com/RiyazMaind", label: "GitHub" },
  { href: "https://x.com/riyazmaind", label: "X" },
];

export default function Contacts() {
  const [formState, setFormState] = useState({ name: "", email: "", message: "" });
  const [statusMessage, setStatusMessage] = useState("");
  const [statusType, setStatusType] = useState<"" | "success" | "error">("");
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleChange = (event: ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = event.target;
    setFormState((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();

    if (!formState.name || !formState.email || !formState.message) {
      setStatusType("error");
      setStatusMessage("Please fill in all fields before sending.");
      return;
    }

    setIsSubmitting(true);
    setStatusType("");
    setStatusMessage("Sending message...");

    try {
      const response = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(formState),
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data?.error || "Unable to send message.");
      }

      setStatusType("success");
      setStatusMessage("Thanks for reaching out! Your message has been sent.");
      setFormState({ name: "", email: "", message: "" });
    } catch (error) {
      console.error(error);
      setStatusType("error");
      setStatusMessage("Your message was not sent. Try again, or email me directly.");
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <section id="contact" className="section">
      <div className="glass panel grid gap-12 md:grid-cols-[1fr_1.15fr] md:gap-16">
        <div>
          <h2 className="heading">Contact</h2>
          <p className="mt-6 max-w-[26ch] text-lead leading-snug">
            Have a project or a role in mind? Send me the details.
          </p>
          <ul className="mt-8 space-y-1">
            {links.map((link) => (
              <li key={link.href}>
                <a
                  href={link.href}
                  className="inline-flex min-h-11 items-center"
                  {...(link.href.startsWith("http")
                    ? { target: "_blank", rel: "noreferrer noopener" }
                    : {})}
                >
                  {link.label}
                </a>
              </li>
            ))}
          </ul>
        </div>

        <form onSubmit={handleSubmit} className="space-y-5">
          <label className="block">
            <span className="text-small font-medium">Name</span>
            <input
              type="text"
              name="name"
              autoComplete="name"
              required
              value={formState.name}
              onChange={handleChange}
              className="field"
            />
          </label>

          <label className="block">
            <span className="text-small font-medium">Email</span>
            <input
              type="email"
              name="email"
              autoComplete="email"
              required
              value={formState.email}
              onChange={handleChange}
              className="field"
            />
          </label>

          <label className="block">
            <span className="text-small font-medium">Message</span>
            <textarea
              name="message"
              required
              value={formState.message}
              onChange={handleChange}
              rows={5}
              className="field"
            />
          </label>

          <button type="submit" disabled={isSubmitting} className="btn btn-solid">
            {isSubmitting ? "Sending…" : "Send message"}
          </button>

          <p
            role="status"
            className={`text-small ${statusType === "error" ? "text-[var(--error)]" : ""}`}
          >
            {statusMessage}
          </p>
        </form>
      </div>
    </section>
  );
}
