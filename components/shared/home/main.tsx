import Hero from './hero';
import ProductCategory from '../category/category';
import PopularProducts from '../popular/popular';
import Review from '../review/review';
import Feature from '../feature/feature';
import FaqBlock from '../faq/faq';
import { client } from '@/lib/sanity/client';
import { allCategoriesQuery, getMainProductsQuery } from '@/lib/sanity/queries';

export default async function HomePage() {
  const products = await client.fetch(getMainProductsQuery);
  const categories = await client.fetch(allCategoriesQuery);

  return (
    <section>
      <Hero products={products} />
      <ProductCategory categories={categories} />
      <PopularProducts />
      <Feature />
      <Review />
      <FaqBlock />
    </section>
  );
}
