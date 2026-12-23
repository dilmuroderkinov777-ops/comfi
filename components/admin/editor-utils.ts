export type Option = { id: string; name: string };
export type MediaOption = { url: string; altText: string };
export type RecordData = Record<string, unknown>;
export const toText = (v: unknown) =>
  typeof v === "string" || typeof v === "number" ? String(v) : "";
export const object = (v: unknown): RecordData =>
  v && typeof v === "object" && !Array.isArray(v) ? (v as RecordData) : {};
export const rows = (v: unknown): RecordData[] =>
  Array.isArray(v) ? v.map(object) : [];

export function brandPayload(data: RecordData): RecordData {
  const name = toText(data.name).trim();
  const description = toText(data.description).trim();
  const logo = toText(data.logo);
  const translations = Object.fromEntries(
    Object.entries(object(data.translations)).map(([language, value]) => {
      const fields = object(value);
      const description = toText(fields.description).trim();
      return [
        language,
        {
          ...fields,
          ...(description
            ? { shortDescription: description.slice(0, 500) }
            : {}),
        },
      ];
    }),
  );
  return {
    ...data,
    translations,
    logo,
    heroImage: logo,
    imageAlt: `${name} logotipi`,
    shortDescription: description.slice(0, 500),
    brandColor: toText(data.brandColor) || "#FF5B14",
    secondaryColor: toText(data.secondaryColor) || "#FFF4EA",
  };
}

export type EditorActions = {
  set: (key: string, value: unknown) => void;
  nested: (key: string, field: string, value: unknown) => void;
  updateRow: (
    key: string,
    index: number,
    field: string,
    value: unknown,
  ) => void;
  addRow: (key: string, row: RecordData) => void;
  removeRow: (key: string, index: number) => void;
  moveRow: (key: string, index: number, delta: number) => void;
  assetInput: (
    value: unknown,
    onChange: (value: string) => void,
    required?: boolean,
    controlId?: string,
  ) => React.ReactNode;
};
