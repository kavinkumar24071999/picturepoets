"use client";

import { useState, type FormEvent } from "react";
import { occasions, whatsappLink } from "@/data/site";

type Fields = {
  name?: string;
  phone?: string;
};

export function InquiryForm() {
  const [fields, setFields] = useState<Fields>({});
  const [whatsapp, setWhatsapp] = useState<string | null>(null);

  function onSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const data = new FormData(event.currentTarget);
    const read = (key: string) => String(data.get(key) || "").trim();
    const name = read("name");
    const phone = read("phone");
    const note = read("note");

    const problems: Fields = {};
    if (name.length < 2) problems.name = "Add your name.";
    if (!/^\d{10,15}$/.test(phone.replace(/\D/g, ""))) {
      problems.phone = "Add a phone number with at least 10 digits.";
    }
    setFields(problems);
    if (Object.keys(problems).length) {
      setWhatsapp(null);
      return;
    }

    const occasion = occasions.find((item) => item.id === read("occasion"))?.label;
    const link = whatsappLink(
      [
        "Hello Picture Poets, I would like to book a session.",
        "",
        `Name: ${name}`,
        `Phone: ${phone}`,
        `Session: ${occasion}`,
        `When: ${read("when") || "Flexible"}`,
        ...(note ? ["", note] : []),
      ].join("\n"),
    );
    setWhatsapp(link);
    window.open(link, "_blank", "noopener");
  }

  return (
    <form className="inquiry" onSubmit={onSubmit} noValidate>
      <div className="field">
        <label htmlFor="name">
          <span>Name</span>
        </label>
        <input id="name" name="name" autoComplete="name" required aria-invalid={Boolean(fields.name)} />
        {fields.name ? <p className="field-error">{fields.name}</p> : null}
      </div>
      <div className="field">
        <label htmlFor="phone">
          <span>Phone or WhatsApp number</span>
        </label>
        <input
          id="phone"
          name="phone"
          type="tel"
          autoComplete="tel"
          required
          aria-invalid={Boolean(fields.phone)}
        />
        {fields.phone ? <p className="field-error">{fields.phone}</p> : null}
      </div>
      <div className="field">
        <label htmlFor="occasion">
          <span>What should we photograph?</span>
        </label>
        <select id="occasion" name="occasion" defaultValue="wedding" required>
          {occasions.map((item) => (
            <option key={item.id} value={item.id}>
              {item.label}
            </option>
          ))}
        </select>
      </div>
      <div className="field">
        <label htmlFor="when">
          <span>When feels right?</span>
        </label>
        <input id="when" name="when" autoComplete="off" placeholder="A weekend in December, or flexible" />
      </div>
      <div className="field">
        <label htmlFor="note">
          <span>A few words</span>
        </label>
        <textarea id="note" name="note" maxLength={800} />
      </div>
      <button className="button button-ink" type="submit">
        Send on WhatsApp
      </button>
      <p className="fine">This opens WhatsApp with your details filled in. Press send there to reach us.</p>
      {whatsapp ? (
        <p className="notice" role="status">
          WhatsApp did not open? <a href={whatsapp}>Open your message here</a>.
        </p>
      ) : null}
    </form>
  );
}
