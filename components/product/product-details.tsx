'use client';

import { useState, useEffect } from 'react';
import { cn } from '@/lib/utils';
import {
  Carousel,
  CarouselContent,
  CarouselItem,
  type CarouselApi,
} from '@/components/ui/carousel';

interface ProductImage {
  id: string;
  src: string;
  alt: string;
}

interface ProductColor {
  name: string;
  value: string;
}

interface ProductDetailsProps {
  product: {
    name: string;
    brand?: string;
    description: string;
    price: number;
    currency?: string;
    slug: string;
    images: ProductImage[];
    sizes?: string[];
    colors?: ProductColor[];
    rating?: number;
    fabric?: string;
  };
}

const WHATSAPP_NUMBER = process.env.NEXT_PUBLIC_WHATSAPP_NUMBER || '';
const SITE_URL = typeof window !== 'undefined' ? window.location.origin : '';

const ProductDetails = ({ product }: ProductDetailsProps) => {
  const [selectedImage, setSelectedImage] = useState(0);
  const [selectedSize, setSelectedSize] = useState<string | null>(
    product.sizes?.[0] || null,
  );
  const [selectedColor, setSelectedColor] = useState<ProductColor | null>(
    product.colors?.[0] || null,
  );
  const [carouselApi, setCarouselApi] = useState<CarouselApi>();

  useEffect(() => {
    if (!carouselApi) return;
    carouselApi.scrollTo(selectedImage);

    const handleSelect = () => {
      setSelectedImage(carouselApi.selectedScrollSnap());
    };

    carouselApi.on('select', handleSelect);
    return () => {
      carouselApi.off('select', handleSelect);
    };
  }, [carouselApi, selectedImage]);

  const whatsappMessage = encodeURIComponent(
    `Здравствуйте! Хочу узнать про товар: ${product.name}${selectedSize ? `, размер: ${selectedSize}` : ''}.\nСсылка: ${SITE_URL}/product/${product.slug}`,
  );

  const whatsappLink = `https://wa.me/${WHATSAPP_NUMBER.replace(/[^0-9]/g, '')}?text=${whatsappMessage}`;

  return (
    <section className="mx-auto max-w-7xl px-4 py-8 md:py-12 lg:px-8">
      <div className="grid grid-cols-1 gap-8 lg:grid-cols-2 lg:gap-16">
        {/* === LEFT: Gallery === */}
        <div className="flex flex-col gap-4">
          {/* Main Image Carousel */}
          <div className="aspect-[3/4] overflow-hidden rounded-3xl bg-stone-100 shadow-sm">
            <Carousel setApi={setCarouselApi} className="size-full">
              <CarouselContent className="h-full">
                {product.images?.map((image) => (
                  <CarouselItem key={image.id} className="h-full">
                    <img
                      src={image.src}
                      alt={image.alt || product.name}
                      className="size-full object-cover"
                    />
                  </CarouselItem>
                ))}
              </CarouselContent>
            </Carousel>
          </div>

          {/* Thumbnails */}
          {product.images?.length > 1 && (
            <div className="flex gap-2 overflow-x-auto pb-1">
              {product.images.map((image, index) => (
                <button
                  key={image.id}
                  onClick={() => setSelectedImage(index)}
                  className={cn(
                    'relative h-20 w-16 flex-shrink-0 overflow-hidden rounded-xl bg-stone-100 transition-all shadow-sm',
                    selectedImage === index
                      ? 'ring-2 ring-amber-800 ring-offset-2'
                      : 'opacity-60 hover:opacity-100',
                  )}
                >
                  <img
                    src={image.src}
                    alt={image.alt}
                    className="size-full object-cover"
                  />
                </button>
              ))}
            </div>
          )}
        </div>

        {/* === RIGHT: Product Info === */}
        <div className="flex flex-col lg:sticky lg:top-24 lg:self-start">
          {/* Brand & Name */}
          <div className="mb-6 border-b border-stone-200 pb-6">
            {product.brand && (
              <p className="mb-1 text-xs font-medium uppercase tracking-[0.2em] text-stone-400">
                {product.brand}
              </p>
            )}
            <h1 className="mb-3 text-2xl font-light tracking-tight text-stone-900 lg:text-3xl">
              {product.name}
            </h1>
            <p className="text-xl font-medium text-stone-900">
              {product.price?.toLocaleString()} {product.currency || '₸'}
            </p>
          </div>

          {/* Description */}
          {product.description && (
            <div className="mb-6">
              <p className="text-sm leading-relaxed text-stone-600">
                {product.description}
              </p>
            </div>
          )}

          {/* Fabric */}
          {product.fabric && (
            <div className="mb-6">
              <p className="mb-1 text-xs font-medium uppercase tracking-[0.15em] text-stone-400">
                Материал
              </p>
              <p className="text-sm text-stone-700">{product.fabric}</p>
            </div>
          )}

          {/* Colors */}
          {product.colors && product.colors.length > 0 && (
            <div className="mb-6">
              <p className="mb-3 text-xs font-medium uppercase tracking-[0.15em] text-stone-400">
                Цвет
                {selectedColor && (
                  <span className="ml-2 normal-case tracking-normal text-stone-600">
                    — {selectedColor.name}
                  </span>
                )}
              </p>
              <div className="flex gap-2">
                {product.colors.map((color) => (
                  <button
                    key={color.name}
                    onClick={() => setSelectedColor(color)}
                    className={cn(
                      'size-8 rounded-full border transition-all shadow-sm',
                      selectedColor?.name === color.name
                        ? 'ring-2 ring-amber-800 ring-offset-2 border-transparent'
                        : 'border-stone-200 hover:ring-2 hover:ring-amber-800/50 hover:ring-offset-1',
                    )}
                    style={{ backgroundColor: color.value }}
                    aria-label={`Цвет: ${color.name}`}
                  />
                ))}
              </div>
            </div>
          )}

          {/* Sizes */}
          {product.sizes && product.sizes.length > 0 && (
            <div className="mb-8">
              <p className="mb-3 text-xs font-medium uppercase tracking-[0.15em] text-stone-400">
                Размер
              </p>
              <div className="flex flex-wrap gap-2">
                {product.sizes.map((size) => (
                  <button
                    key={size}
                    onClick={() => setSelectedSize(size)}
                    className={cn(
                      'flex h-10 min-w-[3rem] items-center justify-center rounded-xl border px-4 text-sm font-medium transition-all',
                      selectedSize === size
                        ? 'border-amber-800 bg-amber-800 text-white shadow-md'
                        : 'border-stone-200 text-stone-700 hover:border-amber-800',
                    )}
                  >
                    {size}
                  </button>
                ))}
              </div>
            </div>
          )}

          {/* WhatsApp Button */}
          <a
            href={whatsappLink}
            target="_blank"
            rel="noopener noreferrer"
            className="flex h-14 w-full items-center justify-center rounded-2xl bg-[#25D366] text-sm font-medium shadow-md transition-all hover:-translate-y-1 hover:shadow-lg hover:bg-[#20bd5a] text-white"
          >
            Написать в WhatsApp
          </a>

          {/* Additional Info */}
          <div className="mt-8 space-y-3 border-t border-stone-200 pt-6">
            <div className="flex items-center gap-2 text-xs text-stone-500">
              <span className="inline-block size-1 rounded-full bg-amber-600" />
              Доставка по всему Казахстану
            </div>
            <div className="flex items-center gap-2 text-xs text-stone-500">
              <span className="inline-block size-1 rounded-full bg-amber-600" />
              Оплата при получении
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default ProductDetails;
