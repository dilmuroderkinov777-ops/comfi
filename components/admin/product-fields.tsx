"use client";
import {
  toText,
  object,
  rows,
  type RecordData,
  type Option,
  type EditorActions,
} from "./editor-utils";
const specLabels: Record<string, string> = {
  ingredients: "Tarkib",
  storageConditions: "Saqlash sharoiti",
  countryOfOrigin: "Ishlab chiqarilgan mamlakat",
  packagingType: "Qadoq turi",
  cartonQuantity: "Qutidagi miqdor",
  cartonDimensions: "Quti o‘lchami",
  grossWeight: "Brutto og‘irlik",
};
const nutritionLabels: Record<string, string> = {
  energy: "Energiya (kcal)",
  protein: "Oqsil (g)",
  fat: "Yog‘ (g)",
  saturatedFat: "To‘yingan yog‘ (g)",
  carbohydrates: "Uglevodlar (g)",
  sugars: "Shakar (g)",
  sodium: "Natriy (mg)",
};
export function ProductFields({
  data,
  id,
  products,
  set,
  nested,
  updateRow,
  addRow,
  removeRow,
  moveRow,
  assetInput,
}: EditorActions & {
  data: RecordData;
  id: string | null;
  products: Option[];
}) {
  const additional = (key: string) => (
    <div className="additional-specs">
      <h3>Qo‘shimcha xususiyatlar</h3>
      {Object.entries(object(object(data[key]).additional)).map(([k, v]) => (
        <div className="key-value-row" key={k}>
          <span>{k}</span>
          <label className="sr-only">
            {k}
            <input
              value={toText(v)}
              onChange={(e) =>
                nested(key, "additional", {
                  ...object(object(data[key]).additional),
                  [k]: e.target.value,
                })
              }
            />
          </label>
          <button
            className="small-button"
            type="button"
            onClick={() => {
              const extra = { ...object(object(data[key]).additional) };
              delete extra[k];
              nested(key, "additional", extra);
            }}
          >
            O‘chirish
          </button>
        </div>
      ))}
      <button
        type="button"
        className="small-button"
        onClick={() => {
          const name = window.prompt("Xususiyat nomi");
          if (name?.trim())
            nested(key, "additional", {
              ...object(object(data[key]).additional),
              [name.trim()]: "",
            });
        }}
      >
        + Xususiyat qo‘shish
      </button>
    </div>
  );
  return (
    <>
      <div className="admin-panel">
        <h2>Variantlar va qadoqlar</h2>
        {rows(data.variants).map((row, i) => (
          <fieldset className="repeat-row" key={i}>
            <legend>Variant {i + 1}</legend>
            <div className="editor-grid">
              {[
                ["sku", "SKU"],
                ["weight", "Og‘irlik"],
                ["weightUnit", "Birlik"],
                ["packageType", "Qadoq turi"],
                ["shelfLife", "Saqlash muddati"],
                ["barcode", "Shtrix-kod"],
              ].map(([k, label]) => (
                <label key={k}>
                  {label}
                  {k === "weightUnit" ? (
                    <select
                      value={toText(row[k])}
                      onChange={(e) =>
                        updateRow("variants", i, k, e.target.value)
                      }
                    >
                      {["g", "kg", "ml", "l"].map((u) => (
                        <option key={u}>{u}</option>
                      ))}
                    </select>
                  ) : (
                    <input
                      type={k === "weight" ? "number" : "text"}
                      min={k === "weight" ? 0.01 : undefined}
                      step={k === "weight" ? "any" : undefined}
                      required={["sku", "weight", "packageType"].includes(k)}
                      value={toText(row[k])}
                      onChange={(e) =>
                        updateRow(
                          "variants",
                          i,
                          k,
                          k === "weight"
                            ? Number(e.target.value)
                            : e.target.value,
                        )
                      }
                    />
                  )}
                </label>
              ))}
            </div>
            <button
              type="button"
              className="small-button danger"
              onClick={() => removeRow("variants", i)}
            >
              Variantni o‘chirish
            </button>
          </fieldset>
        ))}
        <button
          type="button"
          className="small-button"
          onClick={() =>
            addRow("variants", {
              sku: "",
              weight: 50,
              weightUnit: "g",
              packageType: "",
              shelfLife: "",
              barcode: "",
            })
          }
        >
          + Variant qo‘shish
        </button>
      </div>
      <div className="admin-panel">
        <h2>Rasm galereyasi</h2>
        {rows(data.images).map((row, i) => (
          <fieldset key={i} className="repeat-row">
            <legend>Rasm {i + 1}</legend>
            <label>
              Rasm
              {assetInput(
                row.imageUrl,
                (v) => updateRow("images", i, "imageUrl", v),
                true,
              )}
            </label>
            <label>
              Rasm tavsifi
              <input
                required
                value={toText(row.altText)}
                onChange={(e) =>
                  updateRow("images", i, "altText", e.target.value)
                }
              />
            </label>
            <div className="row-actions">
              <button
                type="button"
                onClick={() => moveRow("images", i, -1)}
                disabled={i === 0}
              >
                ↑ Yuqoriga
              </button>
              <button
                type="button"
                onClick={() => moveRow("images", i, 1)}
                disabled={i === rows(data.images).length - 1}
              >
                ↓ Pastga
              </button>
              <button type="button" onClick={() => removeRow("images", i)}>
                O‘chirish
              </button>
            </div>
          </fieldset>
        ))}
        <button
          type="button"
          className="small-button"
          onClick={() =>
            addRow("images", {
              imageUrl: "",
              altText: "",
              sortOrder: rows(data.images).length,
            })
          }
        >
          + Rasm qo‘shish
        </button>
      </div>
      <div className="admin-panel">
        <h2>Tarkib va xususiyatlar</h2>
        <div className="editor-grid">
          {Object.entries(specLabels).map(([k, label]) => (
            <label key={k} className={k === "ingredients" ? "wide" : ""}>
              {label}
              <textarea
                rows={2}
                value={toText(object(data.specification)[k])}
                onChange={(e) => nested("specification", k, e.target.value)}
              />
            </label>
          ))}
        </div>
        {additional("specification")}
      </div>
      <div className="admin-panel">
        <h2>Oziqlanish qiymati · 100 g / 100 ml uchun</h2>
        <div className="editor-grid">
          {Object.entries(nutritionLabels).map(([k, label]) => (
            <label key={k}>
              {label}
              <input
                type="number"
                min="0"
                step="any"
                value={toText(object(data.nutrition)[k])}
                onChange={(e) =>
                  nested(
                    "nutrition",
                    k,
                    e.target.value === "" ? null : Number(e.target.value),
                  )
                }
              />
            </label>
          ))}
        </div>
        {additional("nutrition")}
      </div>
      <div className="admin-panel">
        <h2>Bog‘liq mahsulotlar</h2>
        <div className="related-checkboxes">
          {products
            .filter((p) => p.id !== id)
            .map((p) => (
              <label key={p.id}>
                <input
                  type="checkbox"
                  checked={
                    Array.isArray(data.relatedIds) &&
                    data.relatedIds.includes(p.id)
                  }
                  onChange={(e) =>
                    set(
                      "relatedIds",
                      e.target.checked
                        ? [
                            ...(Array.isArray(data.relatedIds)
                              ? data.relatedIds
                              : []),
                            p.id,
                          ]
                        : (Array.isArray(data.relatedIds)
                            ? data.relatedIds
                            : []
                          ).filter((v) => v !== p.id),
                    )
                  }
                />
                {p.name}
              </label>
            ))}
        </div>
      </div>
    </>
  );
}
