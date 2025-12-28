'use client';

import { navLinks } from '@/data/nav-links.data';

import { Bars3Icon, XMarkIcon } from '@heroicons/react/24/solid';
import { motion } from 'framer-motion';
import Image from 'next/image';
import Link from 'next/link';
import { useState } from 'react';

/**
 * Navbar component
 */
export default function Navbar() {
  const [navVisible, setNavVisible] = useState(false);

  const Icon = navVisible ? XMarkIcon : Bars3Icon;

  return (
    <nav className='fixed z-20 w-full bg-pink-50'>
      <div className='mx-auto flex max-w-7xl items-center justify-between px-4'>
        {/* Logo */}
        <Link href='/' className='duration-150 hover:scale-110'>
          <Image
            src='/assets/logos/logotype.png'
            alt='Zmrzlina na kolech logo'
            width={160}
            height={20}
          />
        </Link>

        {/* Desktop menu */}
        <ul className='hidden items-center gap-8 sm:flex'>
          {navLinks.map((link) => (
            <li key={link.href}>
              <Link
                href={link.href}
                className='text-lg font-bold text-pink-400 duration-150 hover:text-pink-500 hover:underline'>
                {link.label}
              </Link>
            </li>
          ))}
        </ul>

        {/* Mobile menu toggle */}
        <div className='sm:hidden'>
          <Icon
            className='h-8 w-8 cursor-pointer text-pink-600'
            onClick={() => setNavVisible(!navVisible)}
          />
        </div>
      </div>

      {/* Mobile menu */}
      <motion.div
        initial={{ height: 0 }}
        animate={navVisible ? { height: 'auto' } : { height: 0 }}
        transition={{ duration: 0.3 }}
        className='overflow-hidden'>
        <ul className='bg-pink-50 p-4 text-right'>
          {navLinks.map((link) => (
            <li key={link.href} className='mb-2 last:mb-0'>
              <Link
                href={link.href}
                className='text-lg font-bold text-pink-400 duration-150 hover:text-pink-500 hover:underline'
                onClick={() => setNavVisible(false)}>
                {link.label}
              </Link>
            </li>
          ))}
        </ul>
      </motion.div>
    </nav>
  );
}
