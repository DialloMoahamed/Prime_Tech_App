// app/components/Header.tsx
'use client';

import React from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { usePathname, useRouter } from 'next/navigation';

const Header = () => {
  const pathname = usePathname();
  
  return (
    <header>
      <div className="logo">
        <Image
          src="/logo.jpeg"
          alt="Logo de l'entreprise"
          width={155}
          height={145}
        />
      </div>
      <nav>
        <ul>
          <li>
            <Link href="/" className={pathname === '/' ? 'active-link' : ''}>
              Accueil
            </Link>
          </li>
          <li>
            <Link href="/about" className={pathname === '/about' ? 'active-link' : ''}>
              À Propos
            </Link>
          </li>
          <li>
            <Link href="/produits" className={pathname === '/produits' ? 'active-link' : ''}>
              Produits
            </Link>
          </li>
          <li>
            <Link href="/contact" className={pathname === '/contact' ? 'active-link' : ''}>
              Contact
            </Link>
          </li>
        </ul>
      </nav>
    </header>
  );
};

export default Header;
