import Link from 'next/link';
import Image from 'next/image';
import {
  Sheet,
  SheetClose,
  SheetContent,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from '@/components/ui/sheet';
import { Menu, X } from 'lucide-react';
import logo from '@/lib/assets/ethno.png';
import { Button } from '@/components/ui/button';
import { useCategoriesStore } from '@/lib/store/use-categories';

export function Burger() {
  const categories = useCategoriesStore((s) => s.categories);

  console.log('categories', categories);
  return (
    <Sheet>
      <SheetTrigger asChild>
        <Button variant="outline" size="icon" aria-label="Toggle menu">
          <Menu className="h-10 w-10" />
        </Button>
      </SheetTrigger>
      <SheetContent
        side="left"
        className="w-full h-screen p-0 bg-white [&>button]:hidden"
      >
        <SheetHeader className="border-b">
          <SheetTitle>
            <div className="flex items-center justify-between px-6 py-1">
              <Image src={logo} alt="Aiym Ethno Logo" height={35} />
              <SheetClose asChild>
                <X className="h-7 w-7" />
              </SheetClose>
            </div>
          </SheetTitle>
        </SheetHeader>
        <nav className="flex flex-col justify-center px-8 py-4 gap-6">
          {categories.map((category) => (
            <SheetClose asChild key={category._id}>
              <Link
                href={`/category/${category.slug}`}
                className="
                text-3xl md:text-4xl font-light tracking-wide
                hover:opacity-60 transition
              "
              >
                {category.title}
              </Link>
            </SheetClose>
          ))}
        </nav>

        {/* Footer actions */}
        <div className="mt-auto px-8 pb-10 flex flex-col gap-4 text-sm">
          <Link
            href={`https://wa.me/${process.env.NEXT_PUBLIC_WHATSAPP_NUMBER}`}
            target="_blank"
            className="uppercase tracking-wide hover:opacity-70"
          >
            WhatsApp
          </Link>
          <Link
            href={process.env.NEXT_PUBLIC_INSTAGRAM_URL || '#'}
            target="_blank"
            className="uppercase tracking-wide hover:opacity-70"
          >
            Instagram
          </Link>
        </div>
      </SheetContent>
    </Sheet>
  );
}
