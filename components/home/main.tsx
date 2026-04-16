import Hero from './hero';
import ProductCategory from '../category/category';
import { client } from '@/lib/sanity/client';
import {
  allCategoriesQuery,
  getMainProductsQuery,
  allProductsQuery,
} from '@/lib/sanity/queries';
import ProductGrid from '../product/product-grid';
import Link from 'next/link';
import { ArrowRight, Truck, Shield, Heart, Sparkles } from 'lucide-react';

export default async function HomePage() {
  const [products, categories, allProducts] = await Promise.all([
    client.fetch(getMainProductsQuery),
    client.fetch(allCategoriesQuery),
    client.fetch(allProductsQuery),
  ]);

  return (
    <div>
      {/* Hero Slider */}
      <Hero products={products} />

      {/* Brand Promise Banner */}
      <section className="border-y border-stone-200/60 bg-stone-50/50">
        <div className="mx-auto grid max-w-7xl grid-cols-2 gap-4 px-4 py-6 md:grid-cols-4 md:gap-8 md:px-6 lg:px-8">
          {[
            { icon: Truck, text: 'Доставка по всему Казахстану' },
            { icon: Shield, text: 'Гарантия качества' },
            { icon: Heart, text: 'Ручная работа' },
            { icon: Sparkles, text: 'Уникальный дизайн' },
          ].map((item, i) => (
            <div key={i} className="flex items-center gap-3">
              <div className="flex size-10 flex-shrink-0 items-center justify-center rounded-full bg-amber-800/10">
                <item.icon className="size-4 text-amber-800" />
              </div>
              <span className="text-xs font-medium text-stone-600 md:text-sm">
                {item.text}
              </span>
            </div>
          ))}
        </div>
      </section>

      {/* Categories */}
      <ProductCategory categories={categories} />

      {/* About / Brand Story Section */}
      <section className="bg-stone-900 text-white">
        <div className="mx-auto grid max-w-7xl grid-cols-1 lg:grid-cols-2">
          {/* Image side */}
          <div className="relative aspect-square overflow-hidden lg:aspect-auto lg:min-h-[500px]">
            {allProducts?.[0]?.images?.[0] && (
              <img
                src={
                  typeof allProducts[0].images[0] === 'string'
                    ? allProducts[0].images[0]
                    : allProducts[0].images[0].src
                }
                alt="Aiym Ethno коллекция"
                className="size-full object-cover"
              />
            )}
            <div className="absolute inset-0 bg-stone-900/30" />
          </div>

          {/* Text side */}
          <div className="flex flex-col justify-center px-8 py-16 md:px-12 lg:px-16 lg:py-20">
            <p className="mb-3 text-[10px] font-medium uppercase tracking-[0.3em] text-amber-400">
              О бренде
            </p>
            <h2 className="mb-6 text-3xl font-light leading-tight md:text-4xl">
              Традиции в каждой детали
            </h2>
            <p className="mb-4 text-sm leading-relaxed text-stone-300">
              Aiym Ethno — это бренд, который бережно сохраняет казахские
              традиции, переосмысляя их через призму современной моды.
            </p>
            <p className="mb-8 text-sm leading-relaxed text-stone-300">
              Каждое изделие создаётся вручную с использованием натуральных
              тканей и вышивки, вдохновлённой орнаментами кочевников. Мы верим,
              что одежда — это не просто стиль, а способ рассказать свою историю.
            </p>
            <Link
              href="/products"
              className="group inline-flex w-fit items-center gap-2 border border-white/30 px-8 py-3 text-xs font-medium uppercase tracking-[0.15em] transition-all hover:bg-white hover:text-stone-900"
            >
              Смотреть коллекцию
              <ArrowRight className="size-3.5 transition-transform group-hover:translate-x-1" />
            </Link>
          </div>
        </div>
      </section>

      {/* New Arrivals Section */}
      <section className="mx-auto max-w-7xl px-4 py-16 md:px-6 md:py-20 lg:px-8">
        <div className="mb-10 flex items-end justify-between">
          <div>
            <p className="mb-1 text-[10px] font-medium uppercase tracking-[0.3em] text-amber-800">
              Коллекция
            </p>
            <h2 className="text-2xl font-light tracking-tight text-stone-900 md:text-3xl">
              Новые поступления
            </h2>
          </div>
          <Link
            href="/products"
            className="hidden items-center gap-1.5 rounded-full border border-stone-200 px-5 py-2.5 text-xs font-medium text-stone-600 transition-all hover:border-stone-400 hover:text-stone-900 md:flex"
          >
            Все товары
            <ArrowRight className="size-3" />
          </Link>
        </div>

        <ProductGrid products={allProducts?.slice(0, 8) || []} columns={4} />

        <div className="mt-10 text-center md:hidden">
          <Link
            href="/products"
            className="inline-flex items-center gap-1.5 rounded-full border border-stone-200 px-6 py-3 text-xs font-medium text-stone-600 transition-all hover:border-stone-400 hover:text-stone-900"
          >
            Смотреть все товары
            <ArrowRight className="size-3" />
          </Link>
        </div>
      </section>

      {/* Instagram / Social CTA */}
      <section className="border-t border-stone-200/60 bg-stone-50/50 py-16 md:py-20">
        <div className="mx-auto max-w-2xl px-4 text-center">
          <p className="mb-2 text-[10px] font-medium uppercase tracking-[0.3em] text-amber-800">
            Подписывайтесь
          </p>
          <h2 className="mb-4 text-2xl font-light text-stone-900 md:text-3xl">
            @aiym_ethno
          </h2>
          <p className="mb-6 text-sm text-stone-500">
            Следите за новинками, акциями и вдохновением в нашем Instagram
          </p>
          <a
            href={process.env.NEXT_PUBLIC_INSTAGRAM_URL || '#'}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 rounded-full bg-stone-900 px-8 py-3 text-xs font-medium uppercase tracking-[0.15em] text-white transition-all hover:bg-stone-800"
          >
            Подписаться в Instagram
          </a>
        </div>
      </section>
    </div>
  );
}
