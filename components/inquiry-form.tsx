"use client";
import { ArrowLabel } from "@/components/arrow-icon";
import { useTranslations } from "@/components/locale-provider";

import { useState } from "react";
import { contactSchema, partnerSchema } from "@/lib/validation";
type Props = {
  kind: "contact" | "partner";
};
export function InquiryForm({ kind }: Props) {
  const t = useTranslations();
  const [busy, setBusy] = useState(false),
    [done, setDone] = useState(false),
    [error, setError] = useState(""),
    [fields, setFields] = useState<Record<string, string[]>>({});
  async function submit(e: React.SubmitEvent<HTMLFormElement>) {
    e.preventDefault();
    setError("");
    setFields({});
    const form = e.currentTarget;
    const fd = new FormData(form),
      data: Record<string, unknown> = Object.fromEntries(fd);
    const validation = (
      kind === "partner" ? partnerSchema : contactSchema
    ).safeParse(data);
    if (!validation.success) {
      setFields(
        validation.error.flatten().fieldErrors as Record<string, string[]>,
      );
      setError("Belgilangan maydonlarni tekshiring.");
      return;
    }
    setBusy(true);
    try {
      const response = await fetch(`/api/inquiries/${kind}`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(validation.data),
      });
      const result = await response.json();
      if (!response.ok) {
        setError(result.error);
        setFields(result.fields || {});
      } else {
        setDone(true);
        form.reset();
      }
    } catch {
      setError("Internet aloqasini tekshirib, yana urinib ko‘ring.");
    } finally {
      setBusy(false);
    }
  }
  const input = (
    name: string,
    label: string,
    type = "text",
    required = true,
    placeholder?: string,
  ) => (
    <div>
      <label htmlFor={`inquiry-${kind}-${name}`}>
        {t(label)}
        {required && kind === "contact" ? " *" : ""}
      </label>
      <input
        id={`inquiry-${kind}-${name}`}
        name={name}
        type={type}
        required={required}
        placeholder={placeholder ? t(placeholder) : undefined}
        maxLength={name === "email" ? 254 : 180}
        aria-invalid={!!fields[name]}
        aria-describedby={fields[name] ? `error-${name}` : undefined}
      />
      {fields[name] && (
        <p className="field-error" id={`error-${name}`}>
          {t(fields[name][0])}
        </p>
      )}
    </div>
  );
  return (
    <div className="fm">
      <h2 className="u form-title">
        {t(
          kind === "partner" ? "Distribyutorlik so‘rovi" : "Murojaat yuborish",
        )}
      </h2>
      <p>
        {t(
          kind === "partner"
            ? "Telefon raqamingizni qoldiring, siz bilan bog‘lanamiz."
            : "* Majburiy maydonlar",
        )}
      </p>
      {done ? (
        <div className="success" role="status">
          <b>{t("Rahmat! Murojaatingiz saqlandi.")}</b>
          <p>{t("Jamoamiz murojaatingizni ko‘rib chiqadi.")}</p>
          <button className="btn b2" onClick={() => setDone(false)}>
            {t("Yana yozish")}
          </button>
        </div>
      ) : (
        <form onSubmit={submit} noValidate={false}>
          {kind === "partner" ? (
            <>
              {input(
                "companyName",
                "Ism yoki kompaniya nomi",
                "text",
                true,
                "Masalan: Alfa Savdo",
              )}
              {input(
                "phone",
                "Telefon raqam",
                "tel",
                true,
                "+998 __ ___ __ __",
              )}
              <label htmlFor="partner-region">{t("Viloyat / Shahar")}</label>
              <select
                id="partner-region"
                name="region"
                required
                defaultValue="Toshkent shahri"
                aria-invalid={!!fields.region}
                aria-describedby={fields.region ? "error-region" : undefined}
              >
                {[
                  "Toshkent shahri",
                  "Andijon viloyati",
                  "Buxoro viloyati",
                  "Farg‘ona viloyati",
                  "Jizzax viloyati",
                  "Xorazm viloyati",
                  "Namangan viloyati",
                  "Navoiy viloyati",
                  "Qashqadaryo viloyati",
                  "Samarqand viloyati",
                  "Sirdaryo viloyati",
                  "Surxondaryo viloyati",
                  "Toshkent viloyati",
                  "Qoraqalpog‘iston Respublikasi",
                  "Boshqa hudud",
                ].map((region) => (
                  <option key={region} value={region}>
                    {t(region)}
                  </option>
                ))}
              </select>
              {fields.region && (
                <p className="field-error" id="error-region">
                  {t(fields.region[0])}
                </p>
              )}
            </>
          ) : (
            <>
              {input("name", "Ism va familiya")}
              {input("email", "Email", "email")}
              {input("phone", "Telefon", "tel", false)}
              {input("subject", "Mavzu")}
              <label htmlFor={`message-${kind}`}>{t("Xabar *")}</label>
              <textarea
                id={`message-${kind}`}
                name="message"
                required
                minLength={10}
                maxLength={5000}
                rows={4}
                aria-invalid={!!fields.message}
              />
              {fields.message && (
                <p className="field-error">{t(fields.message[0])}</p>
              )}
            </>
          )}
          <div className="honeypot" aria-hidden="true">
            <label htmlFor={`trap-${kind}`}>
              {t("Bu maydonni bo‘sh qoldiring")}
            </label>
            <input
              id={`trap-${kind}`}
              tabIndex={-1}
              autoComplete="off"
              name="trap"
            />
          </div>
          {error && (
            <p className="field-error" role="alert">
              {t(error)}
            </p>
          )}
          <button className="btn" disabled={busy} type="submit">
            <ArrowLabel>
              {t(
                busy
                  ? "Yuborilmoqda…"
                  : kind === "partner"
                    ? "Tijoriy taklifni olish ↗"
                    : "Murojaatni yuborish ↗",
              )}
            </ArrowLabel>
          </button>
          {kind === "contact" && (
            <p className="form-note">
              {t(
                "Ma’lumotlaringiz murojaatingizga javob berish uchun ishlatiladi.",
              )}
            </p>
          )}
        </form>
      )}
    </div>
  );
}
