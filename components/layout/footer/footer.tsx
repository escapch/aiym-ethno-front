import { FC } from 'react';
import Link from 'next/link';
import { Input } from '@/components/ui/input';
import { Button } from '@/components/ui/button';
import { Container } from '../../shared/container';
import logo from '@/lib/assets/aiym_ethno_logo.svg';
import {
  Mail,
  Phone,
  MapPin,
  Twitter,
  Github,
  Linkedin,
  Instagram,
} from 'lucide-react';
import Image from 'next/image';

export const Footer: FC = () => {
  return (
    <footer className="border-t bg-white mt-10">
      <Container className="py-10">
        <div className="grid grid-cols-1 md:grid-cols-5 gap-10">
          <div className="space-y-3 md:col-span-2">
            <Image src={logo} alt="logo" />

            <ul className="space-y-2 text-sm">
              <li className="flex items-center gap-2">
                <Mail className="w-4 h-4" />
                hello@aiymethno.com
              </li>
              <li className="flex items-center gap-2">
                <Phone className="w-4 h-4" />
                +996 (700) 123-456
              </li>
              <li className="flex items-center gap-2">
                <MapPin className="w-4 h-4" />
                Bishkek, Kyrgyzstan
              </li>
            </ul>
          </div>

          {/* Product */}
          <div>
            <h4 className="font-semibold mb-3">Product</h4>
            <ul className="space-y-2 text-sm">
              <li>
                <Link href="#">Features</Link>
              </li>
              <li>
                <Link href="#">Pricing</Link>
              </li>
              <li>
                <Link href="#">Templates</Link>
              </li>
              <li>
                <Link href="#">Releases</Link>
              </li>
            </ul>
          </div>

          {/* Company */}
          <div>
            <h4 className="font-semibold mb-3">Company</h4>
            <ul className="space-y-2 text-sm">
              <li>
                <Link href="#">About</Link>
              </li>
              <li>
                <Link href="#">Blog</Link>
              </li>
              <li>
                <Link href="#">Careers</Link>
              </li>
              <li>
                <Link href="#">Contact</Link>
              </li>
            </ul>
          </div>

          {/* Newsletter */}
          <div className="md:col-span-1">
            <h4 className="font-semibold mb-3">Subscribe</h4>
            <p className="text-sm text-muted-foreground mb-3">
              Get the latest updates and offers.
            </p>
            <form className="flex w-full max-w-sm items-center space-x-2">
              <Input type="email" placeholder="Enter your email" />
              <Button type="submit">Subscribe</Button>
            </form>
          </div>
        </div>

        {/* Нижняя панель */}
        <div className="border-t mt-8 pt-6 flex flex-col md:flex-row items-center justify-between text-sm text-muted-foreground">
          <p>© 2025 AiymEthno. All rights reserved.</p>

          <div className="flex items-center space-x-6 mt-4 md:mt-0">
            <Link href="#">
              <Twitter className="w-4 h-4" />
            </Link>
            <Link href="#">
              <Github className="w-4 h-4" />
            </Link>
            <Link href="#">
              <Linkedin className="w-4 h-4" />
            </Link>
            <Link href="#">
              <Instagram className="w-4 h-4" />
            </Link>
          </div>
        </div>
      </Container>
    </footer>
  );
};
