'use client';

import Image from 'next/image';
import Link from 'next/link';
import { FC } from 'react';
import { Container } from '../../shared/container';
import logo from '@/lib/assets/ethno.png';
import { Burger } from './burger';

export const Header: FC = () => {
  return (
    <header className="sticky top-0 z-50 border-b border-stone-200/50 bg-background/90 backdrop-blur-lg">
      <Container className="flex items-center justify-between py-3 md:py-2">
        <Burger />

        <Link href="/" className="flex items-center">
          <Image src={logo} alt="Aiym Ethno" height={40} />
        </Link>

        <Link
          href="/products"
          className="text-[10px] font-medium uppercase tracking-[0.2em] text-stone-600 transition-colors hover:text-amber-800"
        >
          Каталог
        </Link>
      </Container>
    </header>
  );
};
