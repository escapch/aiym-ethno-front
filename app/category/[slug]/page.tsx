import { Container } from '@/components/shared/container';
import ProductGrid from '@/components/product/product-grid';
import { client } from '@/lib/sanity/client';
import {
  productsByCategorySlugQuery,
  categoryWithProductsQuery,
} from '@/lib/sanity/queries';
import Link from 'next/link';
import { ChevronRight } from 'lucide-react';

export default async function CategoryPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;

  const [category, products] = await Promise.all([
    client.fetch(categoryWithProductsQuery, { slug }),
    client.fetch(productsByCategorySlugQuery, { slug }),
  ]);

  if (!category) {
    return (
      <Container className="flex min-h-[50vh] items-center justify-center">
        <p className="text-sm tracking-wide text-stone-400 uppercase">
          Категория не найдена
        </p>
      </Container>
    );
  }

  return (
    <Container>
      <section className="py-8 md:py-12">
        {/* Breadcrumbs */}
        <nav className="mb-6 flex items-center gap-1 text-xs text-stone-400">
          <Link href="/" className="transition-colors hover:text-stone-700">
            Главная
          </Link>
          <ChevronRight className="size-3" />
          <span className="text-stone-700">{category.title}</span>
        </nav>

        {/* Category Header */}
        <div className="mb-10">
          <h1 className="text-3xl font-light tracking-tight text-stone-900 md:text-4xl lg:text-5xl">
            {category.title}
          </h1>
          {category.description && (
            <p className="mt-4 max-w-2xl text-sm leading-relaxed text-stone-500 md:text-base">
              {category.description}
            </p>
          )}
          <p className="mt-4 text-xs font-medium uppercase tracking-widest text-stone-400">
            {products?.length || 0}{' '}
            {products?.length === 1 ? 'товар' : 'товаров'}
          </p>
        </div>

        {/* Product Grid */}
        <ProductGrid products={products || []} columns={4} />
      </section>
    </Container>
  );
}
