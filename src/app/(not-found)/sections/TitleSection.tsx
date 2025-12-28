'use client';

import { ArrowRightCircleIcon } from '@heroicons/react/24/solid';
import { motion } from 'framer-motion';
import Image from 'next/image';
import Link from 'next/link';

/**
 * Title section component at not found page
 */
export default function TitleSection() {
  return (
    <motion.section
      initial={{ opacity: 0, y: 20, scale: 0.9 }}
      animate={{ opacity: 1, y: 0, scale: 1 }}
      transition={{ type: 'spring', duration: 0.5 }}
      className='mx-auto max-w-7xl items-center gap-16 py-48 sm:py-32 md:grid md:min-h-screen md:grid-cols-2 md:py-0'>
      <div className='flex flex-col justify-center'>
        {/* Title */}
        <p className='text-4xl text-pink-300 sm:text-5xl md:text-6xl'>404</p>
        <h1 className='mt-4 text-5xl leading-tight font-black text-pink-400 sm:text-7xl md:text-9xl'>
          Stránka nenalezena
        </h1>

        {/* Back to home page */}
        <Link
          href='/'
          className='mt-8 inline-flex w-max animate-bounce items-center gap-x-2 rounded-full bg-pink-100 px-4 py-2 text-xl font-bold text-pink-400 uppercase duration-150 hover:bg-pink-200'>
          Zpět na hlavní stránku
          <ArrowRightCircleIcon className='inline-block h-6 w-6 text-pink-400' />
        </Link>
      </div>

      {/* Image */}
      <Image
        src='/assets/not-found/sad_ice_cream.png'
        alt='Zmrzlina na kolech'
        width={600}
        height={600}
        className='mx-auto mt-8 h-auto w-full md:mt-0'
      />
    </motion.section>
  );
}
