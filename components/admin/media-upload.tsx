"use client";
import { useState } from "react";
export function MediaUpload({
  onUploaded,
  altText,
  imagesOnly = false,
}: {
  onUploaded?: (url: string) => void;
  altText?: string;
  imagesOnly?: boolean;
}) {
  const [busy, setBusy] = useState(false),
    [error, setError] = useState(""),
    [done, setDone] = useState("");
  return (
    <form
      className="media-upload"
      onSubmit={async (e) => {
        e.preventDefault();
        const form = e.currentTarget;
        setBusy(true);
        setError("");
        setDone("");
        try {
          const r = await fetch("/api/media", {
            method: "POST",
            body: new FormData(form),
          });
          const result = await r.json();
          if (!r.ok) setError(result.error);
          else {
            setDone(result.url);
            onUploaded?.(result.url);
            form.reset();
            if (!onUploaded) window.location.reload();
          }
        } catch {
          setError("Faylni yuklab bo‘lmadi");
        } finally {
          setBusy(false);
        }
      }}
    >
      <h2>Fayl yuklash</h2>
      <p>
        {imagesOnly ? "JPEG, PNG, WebP" : "JPEG, PNG, WebP yoki PDF"} · 10 MB
        gacha
      </p>
      <label>
        Fayl
        <input
          type="file"
          name="file"
          required
          accept={
            imagesOnly
              ? "image/jpeg,image/png,image/webp"
              : "image/jpeg,image/png,image/webp,application/pdf"
          }
        />
      </label>
      {altText !== undefined ? (
        <input type="hidden" name="altText" value={altText} />
      ) : (
        <label>
          Tasvir yoki hujjat tavsifi
          <input name="altText" required maxLength={300} />
        </label>
      )}
      <button disabled={busy} className="btn" type="submit">
        {busy ? "Yuklanmoqda…" : "Yuklash ↑"}
      </button>
      {error && (
        <p role="alert" className="field-error">
          {error}
        </p>
      )}
      {done && (
        <p role="status" className="success">
          Yuklandi:{" "}
          <a href={done} target="_blank" rel="noopener">
            Faylni ko‘rish ↗
          </a>
        </p>
      )}
    </form>
  );
}
