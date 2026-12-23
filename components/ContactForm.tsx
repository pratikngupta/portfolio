"use client";

import { useState, type FormEvent } from "react";

interface ContactFormProps {
  email: string;
  defaultSubject: string;
  defaultDraft: string;
  defaultStatus: string;
}

export default function ContactForm({
  email,
  defaultSubject,
  defaultDraft,
  defaultStatus,
}: ContactFormProps) {
  const [subject, setSubject] = useState(defaultSubject);
  const [body, setBody] = useState(defaultDraft);
  const [status, setStatus] = useState(defaultStatus);
  const [copied, setCopied] = useState(false);

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const params = new URLSearchParams();
    if (subject.trim()) params.set("subject", subject.trim());
    if (body.trim()) params.set("body", body.trim());
    const query = params.toString();
    window.location.href = `mailto:${email}${query ? `?${query}` : ""}`;
    setStatus(`Opening your mail app to ${email}…`);
  };

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(email);
      setCopied(true);
      setStatus(`Copied ${email} to your clipboard.`);
      window.setTimeout(() => setCopied(false), 2500);
    } catch {
      setStatus(`Email address: ${email}`);
    }
  };

  return (
    <form className="draft" id="draft-form" onSubmit={handleSubmit}>
      <label htmlFor="draft-subject">Subject</label>
      <input
        id="draft-subject"
        name="subject"
        type="text"
        value={subject}
        onChange={(e) => setSubject(e.target.value)}
      />
      <label htmlFor="draft-body">Message</label>
      <textarea
        id="draft-body"
        name="body"
        rows={5}
        value={body}
        onChange={(e) => setBody(e.target.value)}
      />
      <div className="draft-actions">
        <button className="ts-button" type="submit">
          Email {email}
        </button>
        <button
          className="ts-button-secondary"
          type="button"
          onClick={handleCopy}
        >
          {copied ? "Copied email" : "Copy email"}
        </button>
      </div>
      {status && (
        <p className="form-status" id="form-status" aria-live="polite">
          {status}
        </p>
      )}
    </form>
  );
}
