import { Container } from '@/components/shared/container';
import ProductDetails from '@/components/product/product-details';
import { client } from '@/lib/sanity/client';
import { productBySlugQuery } from '@/lib/sanity/queries';
import Link from 'next/link';
import { ChevronRight } from 'lucide-react';

export default async function ProductPage(props: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await props.params;
  const product = await client.fetch(productBySlugQuery, { slug });

  if (!product) {
    return (
      <Container className="flex min-h-[50vh] items-center justify-center">
        <p className="text-sm tracking-wide text-stone-400 uppercase">
          Товар не найден
        </p>
      </Container>
    );
  }

  return (
    <Container>
      {/* Breadcrumbs */}
      <nav className="flex items-center gap-1 px-4 pt-6 text-xs text-stone-400 lg:px-8">
        <Link href="/" className="transition-colors hover:text-stone-700">
          Главная
        </Link>
        <ChevronRight className="size-3" />
        {product.brand && (
          <>
            <span className="transition-colors hover:text-stone-700">
              {product.brand}
            </span>
            <ChevronRight className="size-3" />
          </>
        )}
        <span className="text-stone-700 line-clamp-1">{product.name}</span>
      </nav>

      <ProductDetails product={product} />
    </Container>
  );
}
