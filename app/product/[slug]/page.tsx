import { Container } from '@/components/shared/container';
import ProductDetails from '@/components/shared/product-details/product-details';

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
}

export const productDetails: Product = {
  id: 'high-tops-black',
  brand: 'Adidas',
  name: 'Black technical knit fabric high-tops',
  description: 'Running sneakers with thin elastic laces.',
  price: 450,
  currency: '$',
  rating: 4,
  images: [
    {
      id: 1,
      src: 'https://images.unsplash.com/photo-1633437143567-87c8ef9aa34f?w=600&h=600&fit=crop',
      alt: 'Black technical knit fabric high-tops - View 1',
    },
    {
      id: 2,
      src: 'https://images.unsplash.com/photo-1607522370275-f14206abe5d3?w=600&h=600&fit=crop',
      alt: 'Black technical knit fabric high-tops - View 2',
    },
    {
      id: 3,
      src: 'https://images.unsplash.com/photo-1608231387042-66d1773070a5?w=600&h=600&fit=crop',
      alt: 'Black technical knit fabric high-tops - View 3',
    },
    {
      id: 4,
      src: 'https://images.unsplash.com/photo-1595950653106-6c9ebd614d3a?w=600&h=600&fit=crop',
      alt: 'Black technical knit fabric high-tops - View 4',
    },
  ],
  sizes: [37, 38, 39, 40, 41],
  colors: [
    { name: 'White', value: '#FFFFFF' },
    { name: 'Black', value: '#000000' },
    { name: 'Gray', value: '#6B7280' },
  ],
};
export function Page({ params }: { params: { slug: string } }) {
  return (
    <Container>
      <ProductDetails product={productDetails} />;
    </Container>
  );
}
