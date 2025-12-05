import { Container } from '@/components/shared/container';
import Products from '@/components/shared/products/products';
import { client } from '@/lib/sanity/client';
import { allProductsQuery } from '@/lib/sanity/queries';

export default async function Page() {
  const products = await client.fetch(allProductsQuery);

  console.log('products', products);

  return (
    <Container>
      <Products products={products} />
    </Container>
  );
}
