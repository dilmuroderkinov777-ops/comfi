"use client";
import {
  toText,
  rows,
  type RecordData,
  type EditorActions,
} from "./editor-utils";
export function BrandFields({
  data,
  updateRow,
  addRow,
  removeRow,
  assetInput,
}: Pick<EditorActions, "updateRow" | "addRow" | "removeRow" | "assetInput"> & {
  data: RecordData;
}) {
  return (
    <div className="admin-panel">
      <h2>Brend qo‘shimcha tasvirlari</h2>
      {rows(data.lifestyleImages).map((r, i) => (
        <div className="repeat-row" key={i}>
          <label>
            Tasvir
            {assetInput(
              r.url,
              (v) => updateRow("lifestyleImages", i, "url", v),
              true,
            )}
          </label>
          <label>
            Tavsif
            <input
              required
              value={toText(r.alt)}
              onChange={(e) =>
                updateRow("lifestyleImages", i, "alt", e.target.value)
              }
            />
          </label>
          <button
            type="button"
            className="small-button"
            onClick={() => removeRow("lifestyleImages", i)}
          >
            O‘chirish
          </button>
        </div>
      ))}
      <button
        type="button"
        className="small-button"
        onClick={() => addRow("lifestyleImages", { url: "", alt: "" })}
      >
        + Tasvir qo‘shish
      </button>
    </div>
  );
}
