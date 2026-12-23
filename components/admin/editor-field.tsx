"use client";
import {
  toText,
  type RecordData,
  type Option,
  type EditorActions,
} from "./editor-utils";
import type { Field } from "./config";
export function EditorField({
  field,
  data,
  brands,
  categories,
  set,
  assetInput,
  errors,
  onUpload,
}: Pick<EditorActions, "set" | "assetInput"> & {
  field: Field;
  data: RecordData;
  brands: Option[];
  categories: Option[];
  errors: Record<string, string[]>;
  onUpload: (key: string) => void;
}) {
  const val = data[field.key],
    inputId = `edit-${field.key}`;
  let options = field.options || [];
  if (field.key === "brandId")
    options = brands.map((b) => ({ value: b.id, label: b.name }));
  if (field.key === "categoryId")
    options = categories.map((c) => ({ value: c.id, label: c.name }));
  return (
    <div
      key={field.key}
      className={`editor-field ${field.type === "textarea" ? "wide" : ""} ${field.type === "checkbox" ? "checkbox-field" : ""}`}
    >
      <label htmlFor={inputId}>
        {field.label}
        {field.required ? " *" : ""}
      </label>
      {field.type === "textarea" ? (
        <textarea
          id={inputId}
          rows={field.key === "content" ? 12 : 4}
          required={field.required}
          value={toText(val)}
          onChange={(e) => set(field.key, e.target.value)}
        />
      ) : field.type === "checkbox" ? (
        <input
          type="checkbox"
          id={inputId}
          checked={!!val}
          onChange={(e) => set(field.key, e.target.checked)}
        />
      ) : field.type === "select" ? (
        <select
          id={inputId}
          value={toText(val)}
          required={field.required}
          onChange={(e) => set(field.key, e.target.value)}
        >
          <option value="">Tanlang</option>
          {options.map((o) => (
            <option key={o.value} value={o.value}>
              {o.label}
            </option>
          ))}
        </select>
      ) : field.type === "asset" ? (
        <>
          {assetInput(val, (v) => set(field.key, v), field.required, inputId)}
          <button
            className="small-button"
            type="button"
            onClick={() => {
              onUpload(field.key);
            }}
          >
            + Fayl yuklash
          </button>
        </>
      ) : field.type === "date" ? (
        <input
          id={inputId}
          type="datetime-local"
          value={
            val
              ? new Date(new Date(toText(val)).getTime() + 5 * 60 * 60 * 1000)
                  .toISOString()
                  .slice(0, 16)
              : ""
          }
          onChange={(e) =>
            set(
              field.key,
              e.target.value
                ? new Date(`${e.target.value}+05:00`).toISOString()
                : null,
            )
          }
        />
      ) : (
        <input
          id={inputId}
          type={field.type || "text"}
          value={toText(val)}
          required={field.required}
          min={field.type === "number" ? 0 : undefined}
          autoComplete={field.type === "password" ? "new-password" : undefined}
          onChange={(e) =>
            set(
              field.key,
              field.type === "number" ? Number(e.target.value) : e.target.value,
            )
          }
          aria-invalid={!!errors[field.key]}
        />
      )}
      <small className="field-error">{errors[field.key]?.[0]}</small>
    </div>
  );
}
