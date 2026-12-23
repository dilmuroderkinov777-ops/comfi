"use client";
import { useTranslations } from "@/components/locale-provider";
export default function ErrorPage({
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  const t = useTranslations();
  return (
    <div className="error-page">
      <h1 className="u">{t("Yuklashda xatolik yuz berdi")}</h1>
      <p>{t("Birozdan keyin yana urinib ko‘ring.")}</p>
      <button onClick={reset} className="btn">
        {t("Qayta urinish")}
      </button>
    </div>
  );
}
