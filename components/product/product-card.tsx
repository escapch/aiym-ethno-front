import { Button } from '@/components/ui/button';
import { Card, CardContent, CardFooter } from '@/components/ui/card';
import { FC } from 'react';
import Link from 'next/link';
import { Service } from './products';
interface ProductCardProps {
  product: Service;
}

export const ProductCard: FC<ProductCardProps> = ({ product }) => {
  return (
    <Card
      key={product._id}
      className="flex flex-col gap-4 overflow-hidden rounded-lg py-4 shadow-none transition-shadow duration-300 hover:shadow-md"
    >
      <CardContent className="flex flex-1 flex-col gap-4 px-4">
        {/* Image container - Heart button removed */}
        <div className="aspect-square overflow-hidden">
          <img
            src={product.images?.[0]}
            alt={product.title}
            className="size-full rounded-md object-contain"
            loading="lazy"
            width={400}
            height={400}
          />
        </div>

        <div className="flex flex-1 flex-col">
          <h3 className="mb-1 font-medium text-balance">{product.title}</h3>
          <div className="mt-auto flex items-baseline gap-2">
            {product.discountPrice ? (
              <>
                <p className="font-semibold">{product.discountPrice} тг</p>
                <p className="text-muted-foreground text-sm line-through md:text-base xl:text-sm 2xl:text-base">
                  {product.price} тг
                </p>
              </>
            ) : (
              <p className="font-semibold">{product.price} тг</p>
            )}
          </div>
        </div>
      </CardContent>

      <CardFooter className="px-3 md:px-4">
        <Button
          variant="outline"
          size="sm"
          className="w-full cursor-pointer text-sm"
        >
          <Link href={`/product/${product.slug}`}>Перейти к товару</Link>
        </Button>
      </CardFooter>
    </Card>
  );
};
