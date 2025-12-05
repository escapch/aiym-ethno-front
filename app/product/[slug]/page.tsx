import { Container } from '@/components/shared/container';
import ProductDetails from '@/components/shared/product-details/product-details';
import { client } from '@/lib/sanity/client';
import { productBySlugQuery } from '@/lib/sanity/queries';

export interface Product {
  id: string;
  brand: string;
  name: string;
  description: string;
  price: number;
  currency: string;
  rating: number;
  images: {
    id: number;
    src: string;
    alt: string;
  }[];
  sizes: number[];
  colors: {
    name: string;
    value: string;
  }[];
  slug: string;
}

export default async function ProductPage(props: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await props.params;

  const product = await client.fetch(productBySlugQuery, { slug });

  if (!product)
    return <p className="p-10 text-center text-gray-500">Товар не найден</p>;

  return (
    <Container>
      <ProductDetails product={product} />
    </Container>
  );
}
