import { ArrowIcon } from "@/components/arrow-icon";
import { Photo } from "./ui";
import { getLocale } from "@/server/locale";
import { localizeRecord } from "@/lib/i18n";
export async function ProductCard({
  product,
}: {
  product: {
    name: string;
    slug: string;
    featuredImage: string;
    imageAlt: string;
    isDemo: boolean;
    brand: { name: string };
    translations?: unknown;
  };
}) {
  product = localizeRecord(product, await getLocale());
  return (
    <a
      className={product.isDemo ? "pc" : "pc packshot"}
      href={`/products/${product.slug}`}
    >
      <Photo src={product.featuredImage} alt={product.imageAlt} />
      <h3 className="u">{product.name}</h3>
      <span className="go" aria-hidden="true">
        <ArrowIcon />
      </span>
    </a>
  );
}
