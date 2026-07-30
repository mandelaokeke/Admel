"use client";

import { FormEvent, useState } from "react";

type FormState = "idle" | "sending" | "success" | "error";

export function ContactForm() {
  const [state, setState] = useState<FormState>("idle");
  const [message, setMessage] = useState("");

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setState("sending");
    setMessage("");

    const form = event.currentTarget;
    const data = Object.fromEntries(new FormData(form).entries());

    try {
      const response = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(data),
      });

      const result = (await response.json()) as {
        message?: string;
        fallback?: boolean;
      };

      if (response.ok) {
        form.reset();
        setState("success");
        setMessage("Thank you. Your message has been sent to Admel.");
        return;
      }

      if (result.fallback) {
        const subject = encodeURIComponent(
          `Project enquiry from ${String(data.name || "")}`,
        );
        const body = encodeURIComponent(
          [
            `Name: ${String(data.name || "")}`,
            `Email: ${String(data.email || "")}`,
            `Company: ${String(data.company || "Not provided")}`,
            `Service: ${String(data.service || "Not selected")}`,
            "",
            String(data.details || ""),
          ].join("\n"),
        );
        window.location.href = `mailto:admeltech@gmail.com?subject=${subject}&body=${body}`;
        setState("idle");
        setMessage(
          "Your email app has been opened with the project details ready to send.",
        );
        return;
      }

      setState("error");
      setMessage(result.message || "We could not send your message. Please try again.");
    } catch {
      setState("error");
      setMessage(
        "We could not send your message. Email admeltech@gmail.com directly.",
      );
    }
  }

  return (
    <form className="project-form" onSubmit={handleSubmit}>
      <div className="form-row">
        <label>
          Your name
          <input
            name="name"
            type="text"
            autoComplete="name"
            minLength={2}
            maxLength={80}
            required
          />
        </label>
        <label>
          Work email
          <input
            name="email"
            type="email"
            autoComplete="email"
            maxLength={160}
            required
          />
        </label>
      </div>
      <div className="form-row">
        <label>
          Company <span>(optional)</span>
          <input
            name="company"
            type="text"
            autoComplete="organization"
            maxLength={120}
          />
        </label>
        <label>
          What can we help with?
          <select name="service" defaultValue="" required>
            <option value="" disabled>
              Select a service
            </option>
            <option>Web & digital products</option>
            <option>Cloud & infrastructure</option>
            <option>AI & automation</option>
            <option>SaaS engineering</option>
            <option>Networks & security</option>
            <option>IT advisory</option>
            <option>Something else</option>
          </select>
        </label>
      </div>
      <label>
        Tell us about the challenge
        <textarea
          name="details"
          rows={6}
          minLength={20}
          maxLength={3000}
          placeholder="What are you trying to accomplish, and where do things stand today?"
          required
        />
      </label>
      <label className="form-trap" aria-hidden="true">
        Website
        <input name="website" type="text" tabIndex={-1} autoComplete="off" />
      </label>
      <div className="form-submit">
        <button
          className="button button--primary"
          type="submit"
          disabled={state === "sending"}
        >
          {state === "sending" ? "Sending…" : "Send project enquiry"}
          <span aria-hidden="true">↗</span>
        </button>
        <p
          className={`form-status ${state === "error" ? "form-status--error" : ""}`}
          role="status"
          aria-live="polite"
        >
          {message}
        </p>
      </div>
    </form>
  );
}

