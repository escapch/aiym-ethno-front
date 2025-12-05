'use client';
import { Card } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { ArrowRight, ShoppingBag } from 'lucide-react';
import { Category } from '@/types/category';
import { useRouter } from 'next/navigation';

interface productCategoryProps {
  categories: Category[];
}

export default function ProductCategory({ categories }: productCategoryProps) {
  const router = useRouter();

  return (
    <section className="py-12">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="mb-12 text-center">
          <h2 className="text-3xl font-bold tracking-tight text-balance">
            Популярные категории продуктов
          </h2>
          <p className="text-muted-foreground mt-4 text-lg">
            Исследуйте наши тщательно отобранные категории, чтобы найти
            идеальные этнические наряды, отражающие ваше уникальное наследие и
            стиль.
          </p>
        </div>

        {/* Categories Grid */}
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {categories?.map((category) => (
            <Card
              key={category._id}
              className="group cursor-pointer overflow-hidden py-0 transition-all duration-500 hover:shadow-lg"
            >
              <div className="relative aspect-[5/4] overflow-hidden">
                <img
                  src={category.images[0].src}
                  alt={category.images[0].alt}
                  className="size-full object-cover transition-transform duration-500 group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-black/20 to-transparent" />

                {/* Trending Badge */}
                {category.trending && (
                  <Badge className="absolute top-4 left-4">Trending</Badge>
                )}

                {/* Category Info Overlay */}
                <div className="absolute right-0 bottom-0 left-0 p-6 text-white">
                  <h3 className="mb-1 text-xl font-bold">{category.title}</h3>
                  <p className="mb-3 text-sm text-white/90">
                    {category.description}
                  </p>
                  <div className="flex items-center justify-between">
                    {/* <span className="text-sm">
                      {category.itemCount.toLocaleString()} items
                    </span> */}
                    <Button
                      size="sm"
                      variant="secondary"
                      className="cursor-pointer border-white/30 bg-white/20 text-white backdrop-blur-sm hover:bg-white/30"
                      onClick={() => router.push(`/product/${category.slug}`)}
                    >
                      Перейти
                      <ArrowRight className="ms-2 size-4" />
                    </Button>
                  </div>
                </div>
              </div>
            </Card>
          ))}
        </div>

        {/* Call to Action */}
        <div className="mt-12 text-center">
          <Button
            size="lg"
            className="cursor-pointer gap-2"
            onClick={() => router.push(`/categories`)}
          >
            <ShoppingBag className="size-5" />
            Посмотреть все категории
          </Button>
        </div>
      </div>
    </section>
  );
}
