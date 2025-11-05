import Image from 'next/image';
import { FC } from 'react';
import logo from '@/lib/assets/aiym_ethno_logo.svg';
import { Container } from '../container';
import Link from 'next/link';
import MobileNav from './mobile-nav';
import styles from './header.module.scss';

export const Header: FC = () => {
  return (
    <header className="border-b-2">
      <Container className="p-2 flex justify-between items-center">
        <Link className="a" href="#logo">
          <Image src={logo} alt="logo" />
        </Link>
        <nav>
          <MobileNav />
          <ul className={styles.navigate}>
            <li className={styles.li}>
              <Link className={styles.a} href="#about">
                о нас
              </Link>
            </li>
            <li className={styles.li}>
              <Link className={styles.a} href="#services">
                услуги
              </Link>
            </li>
            <li className={styles.li}>
              <Link className={styles.a} href="#cases">
                кейсы
              </Link>
            </li>
            <li className={styles.li}>
              <Link className={styles.a} href="#contacts">
                контакты
              </Link>
            </li>
          </ul>
        </nav>
      </Container>
    </header>
  );
};
