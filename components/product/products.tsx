'use client';
import { cn } from '@/lib/utils';
import CategoryFilter from '../shared/filter/filter';
import { ProductCard } from './product-card';
import { useProductFilters } from '@/lib/store/use-filters';
import { Category } from '@/types/category';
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
  category?: Category;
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
    <section className={cn('flex flex-col gap-4', className)}>
      <h2 className="text-3xl font-bold tracking-tight text-balance">
        Все товары
      </h2>
      <CategoryFilter />
      <div className="bg-muted/50 rounded-lg border p-4">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-4">
            <span className="text-sm font-medium">Всего {filtered.length}</span>
          </div>
          {/* <div className="text-muted-foreground text-xs">
            Sorted by {sortOptions.find((s) => s.id === selectedSort)?.label}
          </div> */}
        </div>
      </div>
      <div className="mx-auto max-w-7xl">
        {filtered.length > 0 ? (
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 md:grid-cols-3 lg:gap-6 xl:grid-cols-6">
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
