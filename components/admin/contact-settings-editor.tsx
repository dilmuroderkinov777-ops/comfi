"use client";
import { useState } from "react";
import {
  isSocialLink,
  socialFields,
  type ContactSettings,
} from "@/features/company/contact-settings";

export function ContactSettingsEditor({
  initial,
}: {
  initial: ContactSettings;
}) {
  const [data, setData] = useState(initial);
  const [busy, setBusy] = useState(false);
  const [message, setMessage] = useState("");
  const [error, setError] = useState("");
  const [errors, setErrors] = useState<Record<string, string[]>>({});
  const set = (key: keyof ContactSettings, value: string) => {
    setData((previous) => ({ ...previous, [key]: value }));
    setMessage("");
  };
  return (
    <>
      <nav className="breadcrumbs" aria-label="Admin sahifa yo‘li">
        <a href="/admin">Admin</a>
        <span>/</span>
        <span>Kontaktlar</span>
      </nav>
      <div className="admin-heading">
        <div>
          <span className="admin-eyebrow">KONTAKTLAR</span>
          <h1>Aloqa ma’lumotlari</h1>
          <p>Footer va kontakt sahifasidagi ma’lumotlarni boshqaring.</p>
        </div>
      </div>
      <form
        className="entity-editor"
        onSubmit={async (event) => {
          event.preventDefault();
          setBusy(true);
          setError("");
          setErrors({});
          setMessage("");
          try {
            const response = await fetch("/api/admin/contact-settings", {
              method: "PUT",
              headers: { "Content-Type": "application/json" },
              body: JSON.stringify(data),
            });
            const result = await response.json();
            if (!response.ok) {
              setError(result.error);
              setErrors(result.fields || {});
            } else {
              setData(result);
              setMessage("O‘zgarishlar saqlandi.");
            }
          } catch {
            setError("Server bilan aloqa uzildi. Qayta urinib ko‘ring.");
          } finally {
            setBusy(false);
          }
        }}
      >
        <div className="admin-panel">
          <h2>Kontakt ma’lumotlari</h2>
          <div className="editor-grid">
            {[
              { key: "phone", label: "Telefon", type: "tel", maxLength: 40 },
              { key: "email", label: "Email", type: "email", maxLength: 254 },
              {
                key: "address",
                label: "Manzil",
                type: "text",
                maxLength: 1000,
              },
            ].map((field) => (
              <div
                className={`editor-field ${field.key === "address" ? "wide" : ""}`}
                key={field.key}
              >
                <label htmlFor={`contact-${field.key}`}>{field.label} *</label>
                <input
                  id={`contact-${field.key}`}
                  type={field.type}
                  value={data[field.key as keyof ContactSettings]}
                  required
                  maxLength={field.maxLength}
                  onChange={(event) =>
                    set(field.key as keyof ContactSettings, event.target.value)
                  }
                  aria-invalid={!!errors[field.key]}
                />
                <small className="field-error">{errors[field.key]?.[0]}</small>
              </div>
            ))}
          </div>
        </div>
        <div className="admin-panel">
          <h2>Ijtimoiy tarmoqlar</h2>
          <p>
            Havola kiritilgan ikonlar saytda ko‘rinadi. Yashirish uchun havolani
            o‘chiring.
          </p>
          <div className="editor-grid">
            {socialFields.map((field) => (
              <div className="editor-field" key={field.key}>
                <label htmlFor={`contact-${field.key}`}>{field.label}</label>
                <input
                  id={`contact-${field.key}`}
                  type="url"
                  placeholder={field.placeholder}
                  value={data[field.key]}
                  maxLength={1000}
                  onChange={(event) => set(field.key, event.target.value)}
                  aria-invalid={!!errors[field.key]}
                />
                <small>
                  {isSocialLink(data[field.key])
                    ? "Faol — saytda ko‘rinadi"
                    : "Faol emas — saytda ko‘rinmaydi"}
                </small>
                <small className="field-error">{errors[field.key]?.[0]}</small>
              </div>
            ))}
          </div>
        </div>
        <div className="editor-save">
          {error && (
            <p role="alert" className="field-error">
              {error}
            </p>
          )}
          {message && (
            <p role="status" className="success">
              {message}
            </p>
          )}
          <button className="btn" disabled={busy}>
            {busy ? "Saqlanmoqda…" : "O‘zgarishlarni saqlash"}
          </button>
        </div>
      </form>
    </>
  );
}
