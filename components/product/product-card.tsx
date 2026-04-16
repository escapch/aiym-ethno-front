import Link from 'next/link';
import { Badge } from '@/components/ui/badge';

interface ProductCardProduct {
  _id: string;
  name?: string;
  title?: string;
  slug: string;
  price: number;
  discountPrice?: number;
  images?: { id?: string; src: string; alt?: string }[] | string[];
  isNew?: boolean;
  category?: { title: string; slug: string };
}

interface ProductCardProps {
  product: ProductCardProduct;
}

export const ProductCard = ({ product }: ProductCardProps) => {
  const displayName = product.name || product.title || '';

  const firstImage =
    typeof product.images?.[0] === 'string'
      ? (product.images[0] as string)
      : (product.images?.[0] as { src: string })?.src;

  const secondImage =
    typeof product.images?.[1] === 'string'
      ? (product.images[1] as string)
      : (product.images?.[1] as { src: string })?.src;

  return (
    <Link
      href={`/product/${product.slug}`}
      className="group block overflow-hidden rounded-2xl bg-white shadow-sm transition-all duration-300 hover:shadow-md"
    >
      {/* Image */}
      <div className="relative aspect-[3/4] overflow-hidden rounded-t-2xl bg-stone-100">
        {firstImage && (
          <img
            src={firstImage}
            alt={displayName}
            className={`size-full object-cover transition-all duration-700 group-hover:scale-105 ${
              secondImage ? 'group-hover:opacity-0' : ''
            }`}
            loading="lazy"
          />
        )}
        {secondImage && (
          <img
            src={secondImage}
            alt={`${displayName} — вид 2`}
            className="absolute inset-0 size-full object-cover opacity-0 transition-all duration-700 group-hover:scale-105 group-hover:opacity-100"
            loading="lazy"
          />
        )}

        {/* Badges */}
        <div className="absolute top-3 left-3 flex flex-col gap-1.5">
          {product.isNew && (
            <Badge className="rounded-full bg-amber-800 px-3 py-1 text-[10px] font-medium uppercase tracking-widest text-white shadow-sm hover:bg-amber-800">
              Новинка
            </Badge>
          )}
          {product.discountPrice && (
            <Badge className="rounded-full bg-rose-600 px-3 py-1 text-[10px] font-medium uppercase tracking-widest text-white shadow-sm hover:bg-rose-600">
              Скидка
            </Badge>
          )}
        </div>
      </div>

      {/* Info */}
      <div className="p-3 md:p-4">
        {product.category?.title && (
          <p className="mb-0.5 text-[10px] font-medium uppercase tracking-widest text-stone-400">
            {product.category.title}
          </p>
        )}
        <h3 className="text-sm font-medium leading-snug text-stone-800 line-clamp-1">
          {displayName}
        </h3>
        <div className="mt-1.5 flex items-baseline gap-2">
          {product.discountPrice ? (
            <>
              <span className="text-sm font-semibold text-rose-600">
                {product.discountPrice.toLocaleString()} ₸
              </span>
              <span className="text-xs text-stone-400 line-through">
                {product.price.toLocaleString()} ₸
              </span>
            </>
          ) : (
            <span className="text-sm font-semibold text-stone-900">
              {product.price?.toLocaleString()} ₸
            </span>
          )}
        </div>
      </div>
    </Link>
  );
};
