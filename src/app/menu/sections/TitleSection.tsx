'use client';

import { ArrowRightCircleIcon } from '@heroicons/react/24/solid';
import { motion } from 'framer-motion';
import Link from 'next/link';

/**
 * Title section component at menu page
 */
export default function TitleSection() {
  return (
    <motion.section
      initial={{ opacity: 0, y: 20, scale: 0.9 }}
      animate={{ opacity: 1, y: 0, scale: 1 }}
      transition={{ type: 'spring', duration: 0.5 }}
      className='mb-16'>
      {/* Section title */}
      <h1 className='text-6xl font-black text-pink-400 sm:text-5xl md:text-7xl'>Naše menu</h1>

      {/* Section description */}
      <p className='mt-6 max-w-3xl text-xl font-medium text-pink-300 sm:text-2xl'>
        Prohlédněte si naše aktuální příchutě a vyberte si svou oblíbenou zmrzlinu. Každý den nové
        chutě, čerstvé suroviny a spousta sladké radosti!
      </p>

      {/* Link to contact page */}
      <Link
        href='/kontakt'
        className='mt-8 inline-flex items-center gap-x-3 rounded-full bg-pink-100 px-6 py-3 text-xl font-bold text-pink-400 uppercase duration-150 hover:bg-pink-200 sm:text-2xl'>
        Objednat zmrzlinu
        <ArrowRightCircleIcon className='h-6 w-6 text-pink-400' />
      </Link>
    </motion.section>
  );
}
