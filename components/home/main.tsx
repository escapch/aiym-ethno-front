import Hero from './hero';
import ProductCategory from '../category/category';
import PopularProducts from '../shared/popular/popular';
import Feature from '../shared/feature/feature';
import FaqBlock from '../shared/faq/faq';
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
      {/* <Review /> */}
      <FaqBlock />
    </section>
  );
}
