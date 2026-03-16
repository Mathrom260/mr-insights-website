"use client";

import { FormEvent, useState } from "react";

export function ContactForm() {
  const [submitted, setSubmitted] = useState(false);
  const [loading, setLoading] = useState(false);
  const [errorMessage, setErrorMessage] = useState("");

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();

    setSubmitted(false);
    setErrorMessage("");
    setLoading(true);

    const form = event.currentTarget;
    const data = new FormData(form);

    const name = String(data.get("name") ?? "");
    const email = String(data.get("email") ?? "");
    const company = String(data.get("company") ?? "");
    const message = String(data.get("message") ?? "");

    try {
      const response = await fetch("/api/contact", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          name,
          email,
          company,
          message,
        }),
      });

      const result = await response.json();

      if (!response.ok) {
        throw new Error(result.error || "Une erreur est survenue.");
      }

      setSubmitted(true);
      form.reset();
    } catch (error) {
      if (error instanceof Error) {
        setErrorMessage(error.message);
      } else {
        setErrorMessage("Une erreur inconnue est survenue.");
      }
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="form-card page-form-card">
      <p className="home-card-label">Message</p>
      <h3>Envoyer un message</h3>

      <form onSubmit={handleSubmit} className="contact-form">
        <label>
          Nom
          <input name="name" type="text" required />
        </label>

        <label>
          Email
          <input name="email" type="email" required />
        </label>

        <label>
          Soci&eacute;t&eacute;
          <input name="company" type="text" />
        </label>

        <label>
          Message
          <textarea name="message" rows={6} required />
        </label>

        <button className="button button-primary" type="submit" disabled={loading}>
          {loading ? "Envoi..." : "Envoyer"}
        </button>

        {submitted && (
          <p className="form-note">
            Merci, votre message a bien &eacute;t&eacute; envoy&eacute;.
          </p>
        )}

        {errorMessage && <p className="form-note">{errorMessage}</p>}

        {!submitted && !errorMessage && (
          <p className="form-note">
            Le formulaire envoie directement votre message &agrave; MR INSIGHTS.
          </p>
        )}
      </form>
    </div>
  );
}