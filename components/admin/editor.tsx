"use client";
import { useRef, useState } from "react";
import type { Section } from "@/lib/validation";
import { fields, labels } from "./config";
import { MediaUpload } from "./media-upload";
import {
  toText,
  object,
  rows,
  brandPayload,
  type Option,
  type MediaOption,
  type RecordData,
} from "./editor-utils";
import { ProductFields } from "./product-fields";
import { ContentFields } from "./content-fields";
import { EditorField } from "./editor-field";
import { locales, translate, type Locale } from "@/lib/i18n";
export function EntityEditor({
  section,
  id,
  initial,
  brands,
  categories,
  products,
  media,
}: {
  section: Section;
  id: string | null;
  initial: RecordData;
  brands: Option[];
  categories: Option[];
  products: Option[];
  media: MediaOption[];
}) {
  const dialog = useRef<HTMLDialogElement>(null),
    uploadDialog = useRef<HTMLDialogElement>(null);
  const [editLanguage, setEditLanguage] = useState<Locale>("uz");
  const translatable = ["brands", "products", "categories", "pages"].includes(
    section,
  );
  const translatedKeys = [
    "name",
    "description",
    "shortDescription",
    "seoTitle",
    "seoDescription",
    "imageAlt",
    "title",
    "body",
  ];
  const [data, setData] = useState<RecordData>(() => {
      const translations = { ...object(initial.translations) };
      if (translatable)
        for (const language of ["ru", "en"] as const) {
          const defaults: RecordData = {};
          for (const key of translatedKeys) {
            const source = toText(initial[key]);
            const translated = translate(source, language);
            if (source && translated !== source) defaults[key] = translated;
          }
          translations[language] = {
            ...defaults,
            ...object(translations[language]),
          };
        }
      return {
        ...initial,
        translations,
        ...(section === "brands"
          ? { logo: initial.logo || initial.heroImage || "" }
          : {}),
      };
    }),
    [busy, setBusy] = useState(false),
    [error, setError] = useState(""),
    [errors, setErrors] = useState<Record<string, string[]>>({}),
    [mediaOptions, setMediaOptions] = useState(media),
    [uploadTarget, setUploadTarget] = useState("");
  const set = (key: string, v: unknown) => setData((d) => ({ ...d, [key]: v }));
  const nested = (key: string, field: string, v: unknown) =>
    setData((d) => ({ ...d, [key]: { ...object(d[key]), [field]: v } }));
  const updateRow = (key: string, index: number, field: string, v: unknown) =>
    setData((d) => ({
      ...d,
      [key]: rows(d[key]).map((r, i) =>
        i === index ? { ...r, [field]: v } : r,
      ),
    }));
  const addRow = (key: string, row: RecordData) =>
    setData((d) => ({ ...d, [key]: [...rows(d[key]), row] }));
  const removeRow = (key: string, index: number) =>
    setData((d) => ({
      ...d,
      [key]: rows(d[key]).filter((_, i) => i !== index),
    }));
  const moveRow = (key: string, index: number, delta: number) => {
    const r = rows(data[key]);
    if (index + delta < 0 || index + delta >= r.length) return;
    [r[index], r[index + delta]] = [r[index + delta], r[index]];
    set(
      key,
      r.map((v, i) => ({ ...v, sortOrder: i })),
    );
  };
  function assetInput(
    value: unknown,
    onChange: (v: string) => void,
    required = false,
    controlId?: string,
  ) {
    const val = toText(value);
    return (
      <select
        id={controlId}
        value={val}
        required={required}
        onChange={(e) => onChange(e.target.value)}
      >
        <option value="">Fayl tanlang</option>
        {val && !mediaOptions.some((m) => m.url === val) && (
          <option value={val}>{val}</option>
        )}
        {mediaOptions.map((m) => (
          <option value={m.url} key={m.url}>
            {m.altText} · {m.url.split("/").at(-1)}
          </option>
        ))}
      </select>
    );
  }
  async function submit(e: React.SubmitEvent<HTMLFormElement>) {
    e.preventDefault();
    setBusy(true);
    setError("");
    setErrors({});
    const payload = section === "brands" ? brandPayload(data) : { ...data };
    if (section === "products")
      payload.images = rows(data.images).map((r, i) => ({
        ...r,
        sortOrder: i,
      }));
    try {
      const r = await fetch(`/api/admin/${section}${id ? `/${id}` : ""}`, {
        method: id ? "PUT" : "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });
      const result = await r.json();
      if (!r.ok) {
        setError(result.error);
        setErrors(result.fields || {});
      } else {
        window.location.assign(`/admin/${section}?saved=1`);
      }
    } catch {
      setError("Server bilan aloqa uzildi. Qayta urinib ko‘ring.");
    } finally {
      setBusy(false);
    }
  }
  const isInquiry = section === "partners" || section === "contacts";
  return (
    <>
      <nav className="breadcrumbs" aria-label="Admin sahifa yo‘li">
        <a href="/admin">Admin</a>
        <span>/</span>
        <a href={`/admin/${section}`}>{labels[section]}</a>
        <span>/</span>
        <span>{id ? "Tahrirlash" : "Yangi"}</span>
      </nav>
      <div className="admin-heading">
        <div>
          <span className="admin-eyebrow">{labels[section]}</span>
          <h1>{id ? "Ma’lumotni tahrirlash" : "Yangi qo‘shish"}</h1>
          <p>* Majburiy maydonlar</p>
        </div>
        <a className="btn b2" href={`/admin/${section}`}>
          ← Ro‘yxat
        </a>
      </div>
      {isInquiry && (
        <div className="admin-panel inquiry-detail">
          <h2>Murojaat ma’lumotlari</h2>
          <dl>
            {Object.entries(initial)
              .filter(
                ([k, v]) =>
                  !["id", "status"].includes(k) &&
                  (Array.isArray(v) ? v.length > 0 : v !== "" && v !== null),
              )
              .map(([k, v]) => (
                <div key={k}>
                  <dt>
                    {(
                      {
                        companyName: "Kompaniya",
                        region: "Viloyat / Shahar",
                        contactName: "Ism",
                        name: "Ism",
                        country: "Mamlakat",
                        email: "Email",
                        phone: "Telefon",
                        website: "Sayt",
                        interestedBrands: "Qiziqtirgan brendlar",
                        message: "Xabar",
                        subject: "Mavzu",
                        createdAt: "Sana",
                      } as Record<string, string>
                    )[k] || k}
                  </dt>
                  <dd>
                    {k === "interestedBrands" && Array.isArray(v)
                      ? v
                          .map((v) => brands.find((b) => b.id === v)?.name || v)
                          .join(", ")
                      : toText(v)}
                  </dd>
                </div>
              ))}
          </dl>
        </div>
      )}
      <form className="entity-editor" onSubmit={submit}>
        {translatable && (
          <div className="admin-panel">
            <div
              className="editor-language-tabs"
              role="group"
              aria-label="Kontent tili"
            >
              {locales.map((language) => (
                <button
                  className="small-button"
                  key={language}
                  type="button"
                  aria-pressed={editLanguage === language}
                  onClick={() => setEditLanguage(language)}
                >
                  {language.toUpperCase()}
                </button>
              ))}
            </div>
            <p>
              UZ — asosiy til. RU va EN matnlarini shu tugmalar orqali
              tahrirlang. Bo‘sh tarjima uchun asosiy matn ishlatiladi.
            </p>
          </div>
        )}
        <div className="admin-panel">
          <h2>{isInquiry ? "Holat" : "Asosiy ma’lumotlar"}</h2>
          <div className="editor-grid">
            {fields[section].map((field) => (
              <EditorField
                key={field.key}
                field={
                  translatable &&
                  editLanguage !== "uz" &&
                  translatedKeys.includes(field.key)
                    ? {
                        ...field,
                        label: `${field.label} (${editLanguage.toUpperCase()})`,
                        required: false,
                      }
                    : field
                }
                data={
                  translatable &&
                  editLanguage !== "uz" &&
                  translatedKeys.includes(field.key)
                    ? object(object(data.translations)[editLanguage])
                    : data
                }
                brands={brands}
                categories={categories}
                set={(key, value) => {
                  if (
                    !translatable ||
                    editLanguage === "uz" ||
                    !translatedKeys.includes(key)
                  )
                    return set(key, value);
                  setData((previous) => ({
                    ...previous,
                    translations: {
                      ...object(previous.translations),
                      [editLanguage]: {
                        ...object(object(previous.translations)[editLanguage]),
                        [key]: value,
                      },
                    },
                  }));
                }}
                assetInput={assetInput}
                errors={errors}
                onUpload={(key) => {
                  setUploadTarget(key);
                  uploadDialog.current?.showModal();
                }}
              />
            ))}
          </div>
        </div>
        {section === "products" && (
          <ProductFields
            data={data}
            id={id}
            products={products}
            set={set}
            nested={nested}
            updateRow={updateRow}
            addRow={addRow}
            removeRow={removeRow}
            moveRow={moveRow}
            assetInput={assetInput}
          />
        )}
        {(section === "settings" || section === "pages") && (
          <ContentFields
            data={data}
            section={section}
            nested={nested}
            language={editLanguage}
            setTranslatedStatistic={(index, key, value) =>
              setData((previous) => {
                const translations = object(previous.translations);
                const translated = object(translations[editLanguage]);
                const translatedData = object(translated.data);
                const custom = rows(translatedData.statistics);
                const statistics = rows(object(previous.data).statistics).map(
                  (_, i) => ({
                    ...custom[i],
                    ...(index === i ? { [key]: value } : {}),
                  }),
                );
                return {
                  ...previous,
                  translations: {
                    ...translations,
                    [editLanguage]: {
                      ...translated,
                      data: { ...translatedData, statistics },
                    },
                  },
                };
              })
            }
          />
        )}
        {section === "media" && (
          <div className="admin-panel">
            <a href={toText(initial.url)} target="_blank" rel="noopener">
              Faylni ko‘rish ↗
            </a>
            <p>{toText(initial.url)}</p>
          </div>
        )}
        <div className="editor-save">
          {error && (
            <p role="alert" className="field-error">
              {error}
              {Object.entries(errors)
                .filter(([k]) => !fields[section].some((f) => f.key === k))
                .map(([k, v]) => (
                  <span key={k}>
                    {" "}
                    · {k}: {v[0]}
                  </span>
                ))}
            </p>
          )}
          <button className="btn" disabled={busy}>
            {busy ? "Saqlanmoqda…" : "O‘zgarishlarni saqlash"}
          </button>
          {id && !["settings", "pages", "media"].includes(section) && (
            <button
              className="small-button danger"
              type="button"
              onClick={() => dialog.current?.showModal()}
            >
              O‘chirish
            </button>
          )}
        </div>
      </form>
      <dialog ref={dialog} className="confirm-dialog">
        <h2>Yozuvni o‘chirish?</h2>
        <p>
          Ushbu amalni bekor qilib bo‘lmaydi. Bog‘liq ma’lumotlar ham
          o‘chirilishi mumkin.
        </p>
        <div className="row-actions">
          <button
            type="button"
            autoFocus
            onClick={() => dialog.current?.close()}
          >
            Bekor qilish
          </button>
          <button
            type="button"
            className="danger"
            disabled={busy}
            onClick={async () => {
              setBusy(true);
              try {
                const r = await fetch(`/api/admin/${section}/${id}`, {
                  method: "DELETE",
                });
                const result = await r.json();
                if (!r.ok) {
                  setError(result.error);
                  dialog.current?.close();
                } else {
                  window.location.assign(`/admin/${section}`);
                }
              } catch {
                setError("O‘chirib bo‘lmadi");
                dialog.current?.close();
              } finally {
                setBusy(false);
              }
            }}
          >
            O‘chirish
          </button>
        </div>
      </dialog>
      <dialog ref={uploadDialog} className="confirm-dialog upload-dialog">
        <button
          className="dialog-close"
          type="button"
          onClick={() => uploadDialog.current?.close()}
          aria-label="Yopish"
        >
          ×
        </button>
        <MediaUpload
          imagesOnly={section === "brands"}
          altText={
            section === "brands"
              ? `${toText(data.name) || "Brend"} logotipi`
              : undefined
          }
          onUploaded={(url) => {
            setMediaOptions((m) => [
              ...m,
              { url, altText: "Yangi yuklangan fayl" },
            ]);
            set(uploadTarget, url);
            uploadDialog.current?.close();
          }}
        />
      </dialog>
    </>
  );
}
