'use client';

import { useState, useEffect } from 'react';
import { Button } from '@/components/ui/button';
import { cn } from '@/lib/utils';
import { Heart, Star } from 'lucide-react';
import {
  Carousel,
  CarouselContent,
  CarouselItem,
  type CarouselApi,
} from '@/components/ui/carousel';
import { Product } from '@/app/product/[slug]/page';

const ProductDetails = ({ product }: { product: Product }) => {
  console.log('product', product);
  const [selectedImage, setSelectedImage] = useState(0);
  const [selectedSize, setSelectedSize] = useState<number | null>(
    product.sizes[0],
  );
  const [selectedColor, setSelectedColor] = useState(product.colors?.[0] || []);
  const [isWishlisted, setIsWishlisted] = useState(false);
  const [carouselApi, setCarouselApi] = useState<CarouselApi>();

  useEffect(() => {
    if (!carouselApi) return;

    // Set carousel to the selected image
    carouselApi.scrollTo(selectedImage);

    // Update selected image when carousel changes
    const handleSelect = () => {
      const currentIndex = carouselApi.selectedScrollSnap();
      setSelectedImage(currentIndex);
    };

    carouselApi.on('select', handleSelect);
    return () => {
      carouselApi.off('select', handleSelect);
    };
  }, [carouselApi, selectedImage]);

  return (
    <div>
      {/* Product Details */}
      <section className="@container mx-auto max-w-7xl">
        <div className="grid grid-cols-1 gap-6 p-4 lg:grid-cols-2 lg:gap-8 lg:p-6 xl:grid-cols-3 xl:gap-12 xl:p-12">
          {/* Product Info */}
          <div className="flex flex-col justify-between gap-6 lg:gap-8">
            <div className="space-y-2 lg:space-y-4">
              <span className="text-sm font-semibold tracking-wide uppercase">
                {product.brand} —
              </span>
              <h2 className="text-xl font-bold tracking-tight text-balance lg:text-3xl">
                {product.name}
              </h2>
              <p className="text-muted-foreground text-balance">
                {product.description}
              </p>
              <p className="text-2xl font-bold tracking-tight">
                {product.price}
                &nbsp;
                {product.currency}
              </p>
            </div>

            {/* Thumbnails */}
            <div className="flex flex-wrap gap-4">
              {product.images.map((image, index) => (
                <div
                  key={image.id}
                  onMouseEnter={() => setSelectedImage(index)}
                  className={cn(
                    'ring-offset-background size-16 cursor-pointer overflow-hidden rounded-sm ring-offset-2 transition-all lg:size-18',
                    selectedImage === index && 'ring-foreground ring-2',
                  )}
                >
                  <img
                    src={image.src}
                    alt={image.alt}
                    className="size-full object-cover"
                  />
                </div>
              ))}
            </div>
          </div>

          {/* Main Image */}
          <div className="row-span-2 row-start-1 lg:col-start-2 h-[420px] md:h-[520px] lg:h-[600px] overflow-hidden rounded-xl">
            <Carousel setApi={setCarouselApi} className="size-full">
              <CarouselContent>
                {product.images.map((image) => (
                  <CarouselItem key={image.id}>
                    <img
                      src={image.src}
                      alt={image.alt}
                      className="w-full h-full object-cover rounded-lg"
                    />
                  </CarouselItem>
                ))}
              </CarouselContent>
            </Carousel>
          </div>

          {/* Product Attributes */}
          <div className="flex flex-col gap-6 lg:gap-10">
            {/* Size Selection */}
            <div className="space-y-2">
              <h3 className="font-bold">Размеры</h3>
              <div className="flex flex-wrap gap-3">
                {product.sizes.map((size) => (
                  <Button
                    key={size}
                    variant={selectedSize === size ? 'default' : 'outline'}
                    onClick={() => setSelectedSize(size)}
                    className="size-12 cursor-pointer rounded-full p-0"
                  >
                    {size}
                  </Button>
                ))}
              </div>
            </div>

            {/* Color Selection */}
            {product.colors?.length > 0 && (
              <div className="space-y-2">
                <h3 className="font-bold">Цвета</h3>
                <div className="flex space-x-3">
                  {product.colors?.map((color) => (
                    <Button
                      key={color.name}
                      onClick={() => setSelectedColor(color)}
                      className={cn(
                        'ring-offset-background size-8 cursor-pointer rounded-full ring-offset-2 transition-all',
                        selectedColor.name === color.name &&
                          'ring-foreground ring-2',
                        selectedColor.name !== color.name &&
                          ['Black', 'White'].includes(color.name) &&
                          'outline-muted outline-solid',
                      )}
                      style={{ backgroundColor: color.value }}
                      aria-label={`Select ${color.name} color`}
                    />
                  ))}
                </div>
              </div>
            )}

            {/* Reviews */}
            <div className="space-y-2">
              <h3 className="font-bold">Отзывы</h3>
              <div className="flex space-x-1">
                {[...Array(5)].map((_, i) => (
                  <Star
                    key={i}
                    className="text-foreground size-5"
                    fill={i < product.rating ? 'currentColor' : 'none'}
                  />
                ))}
              </div>
            </div>

            {/* Action Buttons */}
            <div className="flex gap-4">
              <a
                href={`https://wa.me/996500968094?text=${encodeURIComponent(
                  `Здравствуйте! Я хочу заказать: ${product.name}.\nЦена: ${product.price} ${product.currency}.\nСсылка на товар: http://localhost:3000/product/${product.slug}`,
                )}`}
                target="_blank"
                rel="noopener noreferrer"
                className="flex-1 cursor-pointer rounded-full bg-green-600 hover:bg-green-700 text-white flex items-center justify-center px-4 py-1.5 text-lg font-medium"
              >
                Написать в WhatsApp
              </a>

              <Button
                variant="outline"
                size="icon"
                className="rounded-full cursor-pointer"
                onClick={() => setIsWishlisted(!isWishlisted)}
                aria-label={
                  isWishlisted ? 'Remove from wishlist' : 'Add to wishlist'
                }
              >
                <Heart
                  className={cn(
                    'size-5',
                    isWishlisted && 'fill-primary text-primary',
                  )}
                />
              </Button>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default ProductDetails;
