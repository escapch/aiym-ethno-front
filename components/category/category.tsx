'use client';
import { ArrowRight } from 'lucide-react';
import { Category } from '@/types/category';
import { useRouter } from 'next/navigation';

interface ProductCategoryProps {
  categories: Category[];
}

export default function ProductCategory({ categories }: ProductCategoryProps) {
  const router = useRouter();

  if (!categories || categories.length === 0) return null;

  return (
    <section className="mx-auto max-w-7xl px-4 py-16 md:px-6 lg:px-8">
      {/* Header */}
      <div className="mb-10 text-center">
        <h2 className="text-2xl font-light uppercase tracking-wide text-neutral-900 md:text-3xl">
          Категории
        </h2>
        <p className="mt-2 text-sm text-neutral-400">
          Исследуйте наши коллекции
        </p>
      </div>

      {/* Categories Grid */}
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {categories?.map((category) => (
          <div
            key={category._id}
            className="group relative cursor-pointer overflow-hidden rounded-3xl shadow-sm transition-all duration-500 hover:-translate-y-1 hover:shadow-xl hover:shadow-amber-900/10"
            onClick={() => router.push(`/category/${category.slug}`)}
          >
            <div className="aspect-[4/5] overflow-hidden bg-stone-100">
              {category.images?.[0]?.src && (
                <img
                  src={category.images[0].src}
                  alt={category.images[0].alt || category.title}
                  className="size-full object-cover transition-transform duration-1000 group-hover:scale-110"
                />
              )}
            </div>

            {/* Overlay */}
            <div className="absolute inset-0 bg-gradient-to-t from-stone-900/80 via-stone-900/20 to-transparent" />

            {/* Category Info */}
            <div className="absolute bottom-0 left-0 right-0 p-6 md:p-8">
              <h3 className="text-xl font-light uppercase tracking-wide text-white md:text-2xl">
                {category.title}
              </h3>
              {category.description && (
                <p className="mt-2 text-sm text-stone-200/80 line-clamp-2 leading-relaxed">
                  {category.description}
                </p>
              )}
              <div className="mt-4 flex w-fit items-center gap-2 rounded-full border border-white/20 bg-white/10 px-5 py-2 text-[10px] font-medium uppercase tracking-[0.2em] text-white backdrop-blur-md transition-all group-hover:bg-white group-hover:text-stone-900">
                Смотреть
                <ArrowRight className="size-3" />
              </div>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
