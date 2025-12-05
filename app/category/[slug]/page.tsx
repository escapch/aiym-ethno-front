import { Categories } from '@/components/shared/categories/categories';
import { Container } from '@/components/shared/container';
import { client } from '@/lib/sanity/client';
import { categoryBySlugQuery } from '@/lib/sanity/queries';

export default async function Page({ params }: { params: { slug: string } }) {
  const { slug } = await params;
  //   const categories = await client.fetch(allCategoriesQuery);
  const product = await client.fetch(categoryBySlugQuery, { slug });

  console.log('product', product);
  return <Container></Container>;
}
