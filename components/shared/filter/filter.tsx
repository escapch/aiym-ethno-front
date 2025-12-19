'use client';

import { useEffect, useState } from 'react';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
  DropdownMenuSeparator,
} from '@/components/ui/dropdown-menu';
import { Search, ChevronDown, X, SlidersHorizontal } from 'lucide-react';
import { useProductFilters } from '@/lib/store/use-filters';

const DEFAULT_CATEGORY = 'all';

export const sortOptions = [
  { id: 'featured', label: 'По умолчанию' },
  { id: 'price-asc', label: 'Цена ↑' },
  { id: 'price-desc', label: 'Цена ↓' },
  { id: 'alphabet-asc', label: 'А–Я' },
  { id: 'alphabet-desc', label: 'Я–А' },
];

export default function CategoryFilter() {
  const {
    category,
    searchQuery,
    sort,
    setCategory,
    setSearchQuery,
    setSort,
    reset,
  } = useProductFilters();

  const [localSearch, setLocalSearch] = useState('');
  const [categoriesList, setCategoriesList] = useState([
    { title: 'Все', _id: DEFAULT_CATEGORY },
  ]);

  useEffect(() => {
    const fetchCategories = async () => {
      const res = await fetch('/api/categories-list');
      const data = await res.json();

      if (data.success) {
        setCategoriesList([
          { title: 'Все', _id: DEFAULT_CATEGORY },
          ...data.data,
        ]);
      }
    };

    fetchCategories();
  }, []);

  const activeFilters = [];

  if (category !== DEFAULT_CATEGORY) {
    const c = categoriesList.find((i) => i._id === category);
    if (c) activeFilters.push({ type: 'category', label: c.title });
  }

  if (searchQuery) {
    activeFilters.push({ type: 'search', label: `"${searchQuery}"` });
  }

  const clearFilter = (type: string) => {
    if (type === 'category') setCategory(DEFAULT_CATEGORY);
    if (type === 'price') {
    }
    if (type === 'search') {
      setSearchQuery('');
      setLocalSearch('');
    }
    if (type === 'sort') setSort('featured');
  };

  return (
    <div className="space-y-4">
      {/* Search and Sort Row */}
      <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        {/* Search */}
        <div className="relative max-w-md flex-1">
          <Search className="text-muted-foreground absolute top-1/2 left-3 size-4 -translate-y-1/2" />
          <Input
            placeholder="Поиск товара..."
            value={localSearch}
            onChange={(e) => {
              setLocalSearch(e.target.value);
              setSearchQuery(e.target.value);
            }}
            className="pl-10"
          />
        </div>

        {/* Sort Dropdown */}
      </div>

      {/* Category and Price Filter Row */}
      <div className="flex justify-between flex-wrap  gap-3">
        {/* Category Dropdown */}
        <DropdownMenu>
          <DropdownMenuTrigger asChild>
            <Button variant="outline" size="sm" className="cursor-pointer">
              Категория: {categoriesList.find((c) => c._id === category)?.title}
              <ChevronDown className="ms-2 size-4" />
            </Button>
          </DropdownMenuTrigger>
          <DropdownMenuContent className="w-56">
            {categoriesList.length > 0 &&
              categoriesList.map((c) => (
                <DropdownMenuItem
                  key={c._id}
                  onClick={() => setCategory(c._id)}
                  className={category === c._id ? 'bg-accent' : ''}
                >
                  <div className="flex w-full items-center justify-between">
                    <span>{c.title}</span>
                  </div>
                </DropdownMenuItem>
              ))}
          </DropdownMenuContent>
        </DropdownMenu>
        <DropdownMenu>
          <DropdownMenuTrigger asChild>
            <Button variant="outline" className="cursor-pointer sm:w-auto">
              <SlidersHorizontal className="me-2 size-4" />
              Сорт: {sortOptions.find((s) => s.id === sort)?.label}
              <ChevronDown className="ms-2 size-4" />
            </Button>
          </DropdownMenuTrigger>
          <DropdownMenuContent align="end" className="w-56">
            {sortOptions.map((option) => (
              <DropdownMenuItem
                key={option.id}
                onClick={() => setSort(option.id)}
                className={sort === option.id ? 'bg-accent' : ''}
              >
                {option.label}
              </DropdownMenuItem>
            ))}
          </DropdownMenuContent>
        </DropdownMenu>
      </div>

      {/* Active Filters */}
      {activeFilters.length > 0 && (
        <div className="flex flex-wrap items-center gap-2">
          <span className="text-muted-foreground text-sm font-medium">
            Активные фильтры:
          </span>
          {activeFilters.map((filter, index) => (
            <Badge key={index} variant="secondary">
              {filter.label}
              <Button
                variant="ghost"
                size="sm"
                className="h-auto cursor-pointer !p-1 text-inherit"
                onClick={() => {
                  clearFilter(filter.type);
                }}
              >
                <X className="size-3" />
              </Button>
            </Badge>
          ))}
          <DropdownMenuSeparator className="mx-2" />
          <Button
            variant="ghost"
            size="sm"
            onClick={() => {
              setLocalSearch('');
              reset();
            }}
            className="text-muted-foreground h-auto cursor-pointer p-1.5 text-xs"
          >
            Очистить все
          </Button>
        </div>
      )}
    </div>
  );
}
