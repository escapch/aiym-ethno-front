'use client';

import Image from 'next/image';
import Link from 'next/link';
import { FC, useState } from 'react';
import { Container } from '../container';
import logo from '@/lib/assets/aiym_ethno_logo.svg';
import { Button } from '@/components/ui/button';
import { Menu, X } from 'lucide-react'; // иконки из lucide-react
import clsx from 'clsx';

export const Header: FC = () => {
  const [open, setOpen] = useState(false);

  const toggleMenu = () => setOpen(!open);

  const navItems = [
    { label: 'О нас', href: '#about' },
    { label: 'Услуги', href: '#services' },
    { label: 'Кейсы', href: '#cases' },
    { label: 'Контакты', href: '#contacts' },
  ];

  return (
    <header className="border-b bg-white/80 backdrop-blur-md sticky top-0 z-50">
      <Container className="flex items-center justify-between py-3 md:py-4">
        {/* Логотип */}
        <Link href="/" className="flex items-center space-x-2">
          <Image src={logo} alt="Aiym Ethno Logo" height={40} />
        </Link>

        {/* Десктоп навигация */}
        <nav className="hidden md:flex space-x-8 text-lg font-medium">
          {navItems.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className="text-gray-700 hover:text-black transition-colors"
            >
              {item.label}
            </Link>
          ))}
        </nav>

        {/* Мобильное меню (бургер) */}
        <div className="md:hidden">
          <Button
            variant="ghost"
            size="icon"
            onClick={toggleMenu}
            aria-label="Toggle menu"
          >
            {open ? (
              <X className="h-10 w-10" />
            ) : (
              <Menu className="h-10 w-10" />
            )}
          </Button>
        </div>

        {/* Выпадающее меню */}
        <div
          className={clsx(
            'absolute left-0 top-full w-full bg-white border-b shadow-md transition-all duration-300 md:hidden',
            open ? 'opacity-100 visible' : 'opacity-0 invisible -translate-y-2',
          )}
        >
          <nav className="flex flex-col p-4 space-y-3 text-center">
            {navItems.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                onClick={() => setOpen(false)}
                className="text-gray-800 hover:text-black text-base py-2"
              >
                {item.label}
              </Link>
            ))}
          </nav>
        </div>
      </Container>
    </header>
  );
};
