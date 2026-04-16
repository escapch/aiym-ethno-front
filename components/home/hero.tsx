'use client';

import { useState, useEffect } from 'react';
import {
  Carousel,
  CarouselContent,
  CarouselItem,
} from '@/components/ui/carousel';
import { useRouter } from 'next/navigation';
import { Product } from '@/types/product';
import { ArrowRight } from 'lucide-react';

export default function Hero({ products }: { products: Product[] }) {
  const [api, setApi] = useState<{
    selectedScrollSnap: () => number;
    scrollTo: (index: number) => void;
  }>();
  const [currentSlide, setCurrentSlide] = useState(0);
  const router = useRouter();

  useEffect(() => {
    if (!api) return;

    const interval = setInterval(() => {
      const nextSlide = (currentSlide + 1) % products.length;
      api.scrollTo(nextSlide);
      setCurrentSlide(nextSlide);
    }, 5000);

    return () => clearInterval(interval);
  }, [api, currentSlide, products.length]);

  return (
    <section className="px-4 pt-4 md:px-6 lg:px-8">
      <div className="relative mx-auto max-w-7xl overflow-hidden rounded-3xl">
        <div className="relative h-[65vh] w-full md:h-[80vh]">
          <Carousel
            className="size-full"
            setApi={setApi}
            opts={{
              align: 'start',
              loop: true,
              duration: 30,
            }}
            onSelect={() => {
              if (api) {
                setCurrentSlide(api.selectedScrollSnap());
              }
            }}
          >
            <CarouselContent className="h-full">
              {products?.map((product) => (
                <CarouselItem key={product._id} className="h-full">
                  <div className="relative size-full">
                    <img
                      src={product.images[0]?.src}
                      alt={product.name}
                      className="size-full object-cover"
                    />

                    {/* Gradient overlay */}
                    <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/20 to-black/5" />

                    {/* Content */}
                    <div className="absolute inset-0 flex flex-col justify-end p-6 md:p-10 lg:p-14">
                      <div className="max-w-lg space-y-3">
                        {product.category?.title && (
                          <p className="text-[10px] font-medium uppercase tracking-[0.3em] text-amber-300">
                            {product.category.title}
                          </p>
                        )}
                        <h2 className="text-3xl font-light tracking-tight text-white md:text-4xl lg:text-5xl">
                          {product.name}
                        </h2>
                        {product.description && (
                          <p className="max-w-md text-sm leading-relaxed text-white/70 line-clamp-2">
                            {product.description}
                          </p>
                        )}
                        <button
                          className="group mt-2 inline-flex items-center gap-2 rounded-full bg-white/15 px-7 py-3 text-xs font-medium uppercase tracking-[0.15em] text-white backdrop-blur-sm transition-all hover:bg-white hover:text-stone-900"
                          onClick={() => router.push(`/product/${product.slug}`)}
                        >
                          Подробнее
                          <ArrowRight className="size-3.5 transition-transform group-hover:translate-x-1" />
                        </button>
                      </div>
                    </div>
                  </div>
                </CarouselItem>
              ))}
            </CarouselContent>
          </Carousel>

          {/* Slide indicators */}
          <div className="absolute bottom-5 left-1/2 flex -translate-x-1/2 gap-2.5">
            {products?.map((_, index) => (
              <button
                key={index}
                onClick={() => {
                  api?.scrollTo(index);
                  setCurrentSlide(index);
                }}
                className={`rounded-full transition-all duration-500 ${
                  currentSlide === index
                    ? 'h-2.5 w-8 bg-white'
                    : 'size-2.5 bg-white/40 hover:bg-white/60'
                }`}
                aria-label={`Слайд ${index + 1}`}
              />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
