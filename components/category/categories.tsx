'use client';
import { FC, useEffect, useMemo, useState } from 'react';
import { cn } from '@/lib/utils';
import { Category } from '@/types/category';
import { Input } from '@/components/ui/input';
import { ArrowRight, Search, X } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Card } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { useRouter } from 'next/navigation';
import { Empty } from '@/components/ui/empty';

interface CategoriesProps {
  className?: string;
  categories: Category[];
}

export const Categories: FC<CategoriesProps> = ({ className, categories }) => {
  const router = useRouter();
  const [searchQuery, setSearchQuery] = useState('');
  const [debouncedQuery, setDebouncedQuery] = useState('');

  useEffect(() => {
    const timeout = setTimeout(() => {
      setDebouncedQuery(searchQuery);
    }, 300);

    return () => clearTimeout(timeout);
  }, [searchQuery]);

  const filteredCategories = useMemo(() => {
    const q = debouncedQuery.trim().toLowerCase();

    if (!q) return categories;

    return categories.filter(
      (cat) =>
        cat.title.toLowerCase().includes(q) ||
        cat.description?.toLowerCase().includes(q) ||
        cat.slug?.toLowerCase().includes(q),
    );
  }, [debouncedQuery, categories]);

  return (
    <section className={cn('p-4 md:px-6 lg:px-8', className)}>
      <div className="mx-auto max-w-7xl flex flex-col gap-8">
        <div className="flex gap-4 flex-col md:flex-row md:items-center md:justify-between">
          <h2 className="text-3xl font-bold tracking-tight text-balance">
            Все категории
          </h2>
          <div className="relative w-full md:w-1/3">
            <Input
              type="search"
              placeholder="Поиск ..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="h-14 rounded-full pe-4 pl-12 text-lg"
              aria-label="Search products"
            />
            <Search className="text-muted-foreground absolute start-4 top-1/2 size-5 -translate-y-1/2" />
            {searchQuery && (
              <Button
                size="lg"
                className="absolute end-2 top-1/2 -translate-y-1/2 cursor-pointer rounded-full px-6"
                onClick={() => setSearchQuery('')}
              >
                <X className="size-5" />
              </Button>
            )}
          </div>
        </div>
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {filteredCategories.length > 0 ? (
            filteredCategories.map((category) => (
              <Card
                key={category._id}
                className="group cursor-pointer overflow-hidden py-0 transition-all duration-500 hover:shadow-lg"
              >
                <div className="relative aspect-[5/4] overflow-hidden">
                  <img
                    src={category.images[0].src}
                    alt={category.images[0].alt}
                    className="size-full object-cover transition-transform duration-500 group-hover:scale-105"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-black/20 to-transparent" />

                  {category.trending && (
                    <Badge className="absolute top-4 left-4">Trending</Badge>
                  )}

                  <div className="absolute right-0 bottom-0 left-0 p-6 text-white">
                    <h3 className="mb-1 text-xl font-bold">{category.title}</h3>
                    <p className="mb-3 text-sm text-white/90">
                      {category.description}
                    </p>
                    <div className="flex items-center justify-between">
                      <Button
                        size="sm"
                        variant="secondary"
                        className="cursor-pointer border-white/30 bg-white/20 text-white backdrop-blur-sm hover:bg-white/30"
                        onClick={() =>
                          router.push(`/category/${category.slug}`)
                        }
                      >
                        Перейти
                        <ArrowRight className="ms-2 size-4" />
                      </Button>
                    </div>
                  </div>
                </div>
              </Card>
            ))
          ) : (
            <div className="col-span-full flex justify-center items-center">
              <Empty />
            </div>
          )}
        </div>
      </div>
    </section>
  );
};
