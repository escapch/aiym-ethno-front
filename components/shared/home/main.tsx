import { FC } from 'react';
import Hero from './hero';
import ProductCategory from '../category/category';
import PopularProducts from '../popular/popular';
import Review from '../review/review';
import Feature from '../feature/feature';
import FaqBlock from '../faq/faq';

export const Main: FC = () => {
  return (
    <section>
      <Hero />
      <ProductCategory />
      <PopularProducts />
      <Feature />
      <Review />
      <FaqBlock />
    </section>
  );
};
