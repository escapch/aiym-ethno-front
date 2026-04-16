import { ProductCard } from './product-card';

interface ProductGridProduct {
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

interface ProductGridProps {
  products: ProductGridProduct[];
  columns?: 2 | 3 | 4;
}

export default function ProductGrid({ products, columns = 4 }: ProductGridProps) {
  const gridCols = {
    2: 'grid-cols-2',
    3: 'grid-cols-2 lg:grid-cols-3',
    4: 'grid-cols-2 md:grid-cols-3 lg:grid-cols-4',
  };

  if (!products || products.length === 0) {
    return (
      <div className="flex min-h-[40vh] items-center justify-center">
        <p className="text-sm tracking-wide text-neutral-400 uppercase">
          Товары не найдены
        </p>
      </div>
    );
  }

  return (
    <div className={`grid ${gridCols[columns]} gap-x-4 gap-y-8 md:gap-x-6 md:gap-y-10`}>
      {products.map((product) => (
        <ProductCard key={product._id} product={product} />
      ))}
    </div>
  );
}
