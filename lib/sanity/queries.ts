import { groq } from 'next-sanity';

// Все товары (для каталога)
export const allProductsQuery = groq`
  *[_type == "product"] | order(createdAt desc) {
    _id,
    title,
    price,
    discountPrice,
    "slug": slug.current,
    "images": images[].asset->url,
    description,
    fabric,
    color,
    isAvailable,
    isNew,
    gender,
    category->{
      _id,
      title,
      "slug": slug.current
    }
  }
`;

// Один товар по slug (для детальной страницы)
export const productBySlugQuery = groq`
  *[_type == "product" && slug.current == $slug][0]{
    "brand": category->title,
    "name": title,
    "description": description,
    "price": price,
    "currency": "тенге",
    "rating": 4,
    "slug": slug.current,

    "images": images[]{
      "id": _key,
      "src": asset->url,
      "alt": coalesce(alt, title)
    },

    "sizes": coalesce(sizes, []),

    "colors": colors[]{ name, value }
  }
`;

// Категория по slug (для страницы категории)
export const categoryBySlugQuery = groq`
  *[_type == "category" && slug.current == $slug][0]{
   _id,
    title,
    description,
    "slug": slug.current,
     "images": images[]{
      "id": _key,
      "src": asset->url,
      "alt": coalesce(alt, title)
    },
  }
`;

// Все категории (для фильтра или меню)
export const allCategoriesQuery = groq`
  *[_type == "category"]{
    _id,
    title,
    description,
    "slug": slug.current,
     "images": images[]{
      "id": _key,
      "src": asset->url,
      "alt": coalesce(alt, title)
    },
  }
`;

export const getMainProductsQuery = groq`
  *[_type == "product" && isFeatured == true] | order(_createdAt desc) {
    _id,
    title,
    price,
    discountPrice,
    "slug": slug.current,

    "images": images[]{
      "id": _key,
      "src": asset->url,
      "alt": coalesce(alt, title)
    },

    description,
    isAvailable,
    isNew,
    gender,

    category->{
      title,
      "slug": slug.current
    }
  }
`;

// Товары по slug категории
export const productsByCategorySlugQuery = groq`
  *[_type == "product" && category->slug.current == $slug] | order(_createdAt desc) {
    _id,
    "name": title,
    price,
    discountPrice,
    "slug": slug.current,
    "images": images[]{
      "id": _key,
      "src": asset->url,
      "alt": coalesce(alt, title)
    },
    description,
    isAvailable,
    isNew,
    gender,
    category->{
      title,
      "slug": slug.current
    }
  }
`;

// Категория с её товарами
export const categoryWithProductsQuery = groq`
  *[_type == "category" && slug.current == $slug][0]{
    _id,
    title,
    description,
    "slug": slug.current,
    "images": images[]{
      "id": _key,
      "src": asset->url,
      "alt": coalesce(alt, title)
    },
  }
`;

// Все категории (для фильтра или меню)
export const CategoriesListQuery = groq`
  *[_type == "category"]{
    _id,
    title,
    "slug": slug.current,
  }
`;
