import { Categories } from '@/components/shared/categories/categories';
import { Container } from '@/components/shared/container';
import { client } from '@/lib/sanity/client';
import { allCategoriesQuery } from '@/lib/sanity/queries';

export default async function Page() {
  const categories = await client.fetch(allCategoriesQuery);

  console.log('products', categories);

  return (
    <Container>
      <Categories categories={categories} />
    </Container>
  );
}
