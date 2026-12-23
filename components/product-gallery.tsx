"use client";
import { useTranslations } from "@/components/locale-provider";

import { useState } from "react";
import { Photo } from "./ui";
export function ProductGallery({
  images,
}: {
  images: { imageUrl: string; altText: string }[];
}) {
  const t = useTranslations();
  const [active, setActive] = useState(0);
  const weightOf = (alt: string) => {
    const match = alt.match(/(?:^|\s)(\d+)\s*(?:g|г)\s*$/i);
    return match ? Number(match[1]) : null;
  };
  const imageWeights = images.map((image) => weightOf(image.altText));
  const weights = [...new Set(imageWeights.filter((weight): weight is number => weight !== null))]
    .sort((a, b) => a - b);
  const hasWeights = weights.length > 1 && imageWeights.every((weight) => weight !== null);
  const currentWeight = imageWeights[active];
  const thumbnails = images
    .map((image, index) => ({ ...image, index }))
    .filter((image) => !hasWeights || imageWeights[image.index] === currentWeight);
  return (
    <div className="gallery">
      <Photo
        src={images[active].imageUrl}
        alt={images[active].altText}
        priority
        className="detail-image"
      />
      {hasWeights && (
        <div className="gallery-weights" role="group" aria-label={t("Og‘irlik")}>
          <span>{t("Og‘irlik")}</span>
          <div>
            {weights.map((weight) => (
              <button
                key={weight}
                type="button"
                aria-pressed={currentWeight === weight}
                onClick={() => {
                  if (currentWeight !== weight) {
                    const flavor = images[active].altText.replace(/\s*,?\s*\d+\s*(?:g|г)\s*$/i, "");
                    const sameFlavor = images.findIndex((image, index) =>
                      imageWeights[index] === weight &&
                      image.altText.replace(/\s*,?\s*\d+\s*(?:g|г)\s*$/i, "") === flavor,
                    );
                    setActive(sameFlavor >= 0 ? sameFlavor : imageWeights.indexOf(weight));
                  }
                }}
              >
                {weight} {t("g")}
              </button>
            ))}
          </div>
        </div>
      )}
      {thumbnails.length > 1 && (
        <div className="thumbnails">
          {thumbnails.map((img, i) => (
            <button
              key={`${img.imageUrl}-${img.index}`}
              type="button"
              onClick={() => setActive(img.index)}
              aria-label={t("{number}-rasmni ko‘rsatish", { number: i + 1 })}
              aria-pressed={active === img.index}
            >
              <Photo src={img.imageUrl} alt={img.altText} />
            </button>
          ))}
        </div>
      )}
    </div>
  );
}
