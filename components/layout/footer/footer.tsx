import { FC } from 'react';
import Link from 'next/link';
import { Container } from '../../shared/container';
import { Instagram } from 'lucide-react';

const WHATSAPP_NUMBER = process.env.NEXT_PUBLIC_WHATSAPP_NUMBER || '';
const INSTAGRAM_URL = process.env.NEXT_PUBLIC_INSTAGRAM_URL || '#';

export const Footer: FC = () => {
  return (
    <footer className="border-t border-stone-200/60 bg-stone-50">
      <Container className="py-16 md:py-20">
        <div className="grid grid-cols-1 gap-12 md:grid-cols-3">
          {/* Brand */}
          <div className="space-y-4">
            <h3 className="text-xl font-light tracking-[0.1em] text-stone-900">
              Aiym Ethno
            </h3>
            <p className="max-w-xs text-sm leading-relaxed text-stone-500">
              Уникальная этническая одежда, в которой традиции встречаются с
              современностью.
            </p>
          </div>

          {/* Navigation */}
          <div>
            <h4 className="mb-5 text-[10px] font-medium uppercase tracking-[0.2em] text-stone-400">
              Навигация
            </h4>
            <ul className="space-y-3">
              <li>
                <Link
                  href="/"
                  className="text-sm text-stone-600 transition-colors hover:text-amber-800"
                >
                  Главная
                </Link>
              </li>
              <li>
                <Link
                  href="/products"
                  className="text-sm text-stone-600 transition-colors hover:text-amber-800"
                >
                  Каталог
                </Link>
              </li>
            </ul>
          </div>

          {/* Contacts */}
          <div>
            <h4 className="mb-5 text-[10px] font-medium uppercase tracking-[0.2em] text-stone-400">
              Контакты
            </h4>
            <ul className="space-y-3">
              <li>
                <Link
                  href={`https://wa.me/${WHATSAPP_NUMBER.replace(/[^0-9]/g, '')}`}
                  target="_blank"
                  className="text-sm text-stone-600 transition-colors hover:text-amber-800"
                >
                  WhatsApp
                </Link>
              </li>
              <li>
                <Link
                  href={INSTAGRAM_URL}
                  target="_blank"
                  className="flex items-center gap-2 text-sm text-stone-600 transition-colors hover:text-amber-800"
                >
                  <Instagram className="size-4" />
                  Instagram
                </Link>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom */}
        <div className="mt-16 flex flex-col items-center justify-between border-t border-stone-200/60 pt-8 sm:flex-row">
          <p className="text-xs text-stone-500">
            © {new Date().getFullYear()} Aiym Ethno. Все права защищены.
          </p>
        </div>
      </Container>
    </footer>
  );
};
