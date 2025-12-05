export interface ProductImage {
  id: string;
  src: string;
  alt: string;
}

export interface ProductColor {
  name: string;
  value: string;
}

export interface ProductCategory {
  title: string;
  slug: string;
}

export interface Product {
  _id: string;
  name: string;
  brand: string;
  description: string;
  slug: string;

  price: number;
  discountPrice?: number;
  currency: string;

  images: ProductImage[];

  sizes: string[];
  colors: ProductColor[];

  isAvailable: boolean;
  isNew: boolean;
  gender: string;
  isFeatured: boolean;

  category: ProductCategory;
}
