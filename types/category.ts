export interface CategoryImage {
  id: string;
  src: string;
  alt: string;
}

export interface Category {
  _id: string;
  title: string;
  description: string;
  slug: string;
  images: CategoryImage[];
  trending?: boolean;
}
