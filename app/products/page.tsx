import { Container } from '@/components/shared/container';
import CategoryFilter from '@/components/shared/filter/filter';
import Products from '@/components/shared/products/products';
import { FC } from 'react';

export default function Page() {
  return (
    <Container>
      <CategoryFilter />
      <Products />
    </Container>
  );
}
