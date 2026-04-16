'use client';
import { cn } from '@/lib/utils';
import CategoryFilter from '../shared/filter/filter';
import { ProductCard } from './product-card';
import { useProductFilters } from '@/lib/store/use-filters';
import { Empty } from '../ui/empty';

export interface Service {
  _id: number;
  title: string;
  price: number;
  rating: number;
  images: string[];
  description: string;
  originalPrice: number;
  reviews: number;
  slug: string;
  category?: { _id: string; title: string; slug: string };
  discountPrice: string;
}

interface ListingProps {
  className?: string;
  products: Service[];
}

const sortFunctions: Record<string, (a: Service, b: Service) => number> = {
  'price-asc': (a, b) => {
    const priceA = Number(a.discountPrice ?? a.price);
    const priceB = Number(b.discountPrice ?? b.price);
    return priceA - priceB;
  },
  'price-desc': (a, b) => {
    const priceA = Number(a.discountPrice ?? a.price);
    const priceB = Number(b.discountPrice ?? b.price);
    return priceB - priceA;
  },
  'alphabet-asc': (a, b) => a.title.localeCompare(b.title),
  'alphabet-desc': (a, b) => b.title.localeCompare(a.title),
};

export default function Products({ className, products }: ListingProps) {
  const { category, searchQuery, sort } = useProductFilters();

  let filtered = [...products];

  if (category !== 'all') {
    filtered = filtered.filter((p) => p.category?._id === category);
  }

  if (searchQuery.trim()) {
    filtered = filtered.filter((p) =>
      p.title.toLowerCase().includes(searchQuery.toLowerCase()),
    );
  }
  if (sort !== 'featured' && sortFunctions[sort]) {
    filtered.sort(sortFunctions[sort]);
  }

  return (
    <section className={cn('py-8 md:py-12', className)}>
      <h1 className="mb-2 text-3xl font-light tracking-tight text-stone-900 md:text-4xl lg:text-5xl">
        Все товары
      </h1>
      <p className="mb-8 text-xs font-medium uppercase tracking-widest text-stone-400">
        {filtered.length} {filtered.length === 1 ? 'товар' : 'товаров'}
      </p>

      <CategoryFilter />

      <div className="mt-8">
        {filtered.length > 0 ? (
          <div className="grid grid-cols-2 gap-x-4 gap-y-8 md:grid-cols-3 md:gap-x-6 md:gap-y-10 lg:grid-cols-4">
            {filtered.map((product) => (
              <ProductCard product={product} key={product._id} />
            ))}
          </div>
        ) : (
          <Empty />
        )}
      </div>
    </section>
  );
}
