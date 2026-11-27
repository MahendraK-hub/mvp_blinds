import Link from "next/link";
import { Media } from "@/components/ui/Media";
import type { Country, Product } from "@/lib/content/types";
import { budgetLabel } from "@/lib/location";

export function ProductCard({ product, country, className }: { product: Product; country: Country; className?: string }) {
  return (
    <Link href={`/${country.code}/${product.category}/${product.slug}`} className={`group block ${className ?? ""}`}>
      <div className="overflow-hidden rounded-[var(--radius-card)]">
        <Media
          slot={`products/${product.category}-${product.slug}-card`}
          alt={product.name}
          className="aspect-[4/5] transition-transform duration-700 ease-[var(--ease-soft)] group-hover:scale-[1.04]"
          sizes="(min-width:1024px) 280px, (min-width:640px) 45vw, 80vw"
        />
      </div>
      <div className="mt-4 flex items-start justify-between gap-3">
        <h3 className="text-lg font-semibold">{product.name}</h3>
        <span className="text-sm text-stone" aria-label={`Budget tier ${product.budget} of 3`}>
          {budgetLabel(product.budget, country)}
        </span>
      </div>
      <p className="mt-1 flex flex-wrap gap-1.5">
        {product.tags.map((t) => (
          <span key={t} className="rounded-full bg-sand/60 px-2.5 py-0.5 text-xs text-ink/80">{t}</span>
        ))}
      </p>
    </Link>
  );
}
