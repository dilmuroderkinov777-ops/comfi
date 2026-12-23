"use client";
import { localizeRecord, type Locale } from "@/lib/i18n";
import {
  toText,
  object,
  rows,
  type RecordData,
  type EditorActions,
} from "./editor-utils";
export function ContentFields({
  data,
  section,
  nested,
  language = "uz",
  setTranslatedStatistic,
}: Pick<EditorActions, "nested"> & {
  data: RecordData;
  section: "settings" | "pages";
  language?: Locale;
  setTranslatedStatistic?: (index: number, key: string, value: string) => void;
}) {
  if (toText(data.key) === "holding-statistics" && language !== "uz") {
    const localized = localizeRecord(data, language);
    return (
      <div className="admin-panel">
        <h2>Statistika matnlari ({language.toUpperCase()})</h2>
        {rows(object(localized.data).statistics).map((stat, index) => (
          <fieldset className="repeat-row" key={index}>
            <legend>Karta {index + 1}</legend>
            {[
              ["unit", "Birlik / qo‘shimcha"],
              ["label", "Sarlavha"],
              ["description", "Tavsif"],
            ].map(([key, label]) => (
              <label key={key}>
                {label}
                <input
                  value={toText(stat[key])}
                  onChange={(event) =>
                    setTranslatedStatistic?.(index, key, event.target.value)
                  }
                />
              </label>
            ))}
          </fieldset>
        ))}
      </div>
    );
  }
  return (
    <div className="admin-panel">
      <h2>{section === "settings" ? "SEO va footer" : "Qo‘shimcha kontent"}</h2>
      {section === "settings" ? (
        <div className="editor-grid">
          {[
            ["footerText", "Footer matni"],
            ["seoTitle", "SEO sarlavha"],
            ["seoDescription", "SEO tavsif"],
          ].map(([k, label]) => (
            <label key={k}>
              {label}
              <input
                value={toText(object(data.data)[k])}
                onChange={(e) => nested("data", k, e.target.value)}
              />
            </label>
          ))}
        </div>
      ) : toText(data.key) === "holding-statistics" ? (
        <>
          <h3>Statistika kartalari</h3>
          {rows(object(data.data).statistics).map((stat, index) => (
            <fieldset className="repeat-row" key={index}>
              <legend>Karta {index + 1}</legend>
              {[
                ["value", "Qiymat"],
                ["unit", "Birlik / qo‘shimcha"],
                ["label", "Sarlavha"],
                ["description", "Tavsif"],
              ].map(([key, label]) => (
                <label key={key}>
                  {label}
                  <input
                    type={key === "value" ? "number" : "text"}
                    min={key === "value" ? 0 : undefined}
                    value={toText(stat[key])}
                    onChange={(event) =>
                      nested(
                        "data",
                        "statistics",
                        rows(object(data.data).statistics).map((row, i) =>
                          i === index
                            ? { ...row, [key]: event.target.value }
                            : row,
                        ),
                      )
                    }
                  />
                </label>
              ))}
              <label>
                Ikon
                <select
                  value={toText(stat.icon)}
                  onChange={(event) =>
                    nested(
                      "data",
                      "statistics",
                      rows(object(data.data).statistics).map((row, i) =>
                        i === index
                          ? { ...row, icon: event.target.value }
                          : row,
                      ),
                    )
                  }
                >
                  {[
                    ["history_toggle_off", "Tajriba"],
                    ["badge", "Jamoa"],
                    ["factory", "Fabrika"],
                    ["precision_manufacturing", "Quvvat"],
                    ["category", "Mahsulotlar"],
                    ["public", "Eksport"],
                  ].map(([value, label]) => (
                    <option key={value} value={value}>
                      {label}
                    </option>
                  ))}
                </select>
              </label>
              <label className="checkbox-label">
                <input
                  type="checkbox"
                  checked={stat.highlight === true}
                  onChange={(event) =>
                    nested(
                      "data",
                      "statistics",
                      rows(object(data.data).statistics).map((row, i) =>
                        i === index
                          ? { ...row, highlight: event.target.checked }
                          : row,
                      ),
                    )
                  }
                />{" "}
                To‘q sariq karta
              </label>
            </fieldset>
          ))}
        </>
      ) : toText(data.key) === "manufacturing" ? (
        <>
          <h3>Tasdiqlangan ko‘rsatkichlar</h3>
          {rows(object(data.data).statistics).map((r, i) => (
            <div className="repeat-row" key={i}>
              <label>
                Qiymat
                <input
                  value={toText(r.value)}
                  onChange={(e) =>
                    nested(
                      "data",
                      "statistics",
                      rows(object(data.data).statistics).map((v, j) =>
                        j === i ? { ...v, value: e.target.value } : v,
                      ),
                    )
                  }
                />
              </label>
              <label>
                Nomi
                <input
                  value={toText(r.label)}
                  onChange={(e) =>
                    nested(
                      "data",
                      "statistics",
                      rows(object(data.data).statistics).map((v, j) =>
                        j === i ? { ...v, label: e.target.value } : v,
                      ),
                    )
                  }
                />
              </label>
              <label className="checkbox-label">
                <input
                  type="checkbox"
                  checked={r.verified === true}
                  onChange={(e) =>
                    nested(
                      "data",
                      "statistics",
                      rows(object(data.data).statistics).map((v, j) =>
                        j === i ? { ...v, verified: e.target.checked } : v,
                      ),
                    )
                  }
                />{" "}
                Tasdiqlangan ma’lumot
              </label>
              <button
                type="button"
                className="small-button"
                onClick={() =>
                  nested(
                    "data",
                    "statistics",
                    rows(object(data.data).statistics).filter(
                      (_, j) => i !== j,
                    ),
                  )
                }
              >
                O‘chirish
              </button>
            </div>
          ))}
          <button
            type="button"
            className="small-button"
            onClick={() =>
              nested("data", "statistics", [
                ...rows(object(data.data).statistics),
                { value: "", label: "", verified: false },
              ])
            }
          >
            + Ko‘rsatkich qo‘shish
          </button>
        </>
      ) : (
        <p>Asosiy kontent yuqoridagi matn orqali boshqariladi.</p>
      )}
    </div>
  );
}
