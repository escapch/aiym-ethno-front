import { cn } from '@/lib/utils';
import { ProductCard } from '../product-card/product-card';
import CategoryFilter from '../filter/filter';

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
}

interface ListingProps {
  className?: string;
  products: Service[];
}

export default function Products({ className, products }: ListingProps) {
  return (
    <>
      <CategoryFilter />
      <section className={cn('p-4 md:px-6 lg:px-8', className)}>
        <div className="mx-auto max-w-7xl">
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 md:grid-cols-3 lg:gap-6 xl:grid-cols-6">
            {products &&
              products.map((product) => (
                <ProductCard product={product} key={product._id} />
              ))}
          </div>
        </div>
      </section>
    </>
  );
}
