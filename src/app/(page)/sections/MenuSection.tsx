'use client';

import { ArrowRightCircleIcon } from '@heroicons/react/24/solid';
import { motion } from 'framer-motion';
import Link from 'next/link';

/**
 * Menu section component at home page
 */
export default function MenuSection() {
  return (
    <motion.section
      initial={{ opacity: 0, y: 20, scale: 0.9 }}
      animate={{ opacity: 1, y: 0, scale: 1 }}
      transition={{ type: 'spring', duration: 0.5, delay: 0.2 }}
      className='mx-auto max-w-7xl px-4 py-24 sm:py-32'>
      <div className='flex flex-col justify-center'>
        {/* Section title */}
        <p className='text-4xl text-pink-300 sm:text-5xl md:text-6xl'>Ochutnejte naše</p>
        <h2 className='mt-4 text-5xl leading-tight font-black text-pink-400 sm:text-7xl md:text-9xl'>
          Sladké menu
          <br />
          přímo k vám
        </h2>

        {/* Section description */}
        <p className='mt-6 max-w-xl text-xl text-pink-300 sm:mt-8 sm:text-2xl'>
          Nemusíte čekat, až nás potkáte na ulici – prohlédněte si naše aktuální nabídky a
          objednejte si zmrzlinu přímo domů. Každý den nové příchutě a spousta sladké radosti!
        </p>

        {/* Link to menu page */}
        <Link
          href='/menu'
          className='mt-8 inline-flex w-max animate-bounce items-center gap-x-2 rounded-full bg-pink-100 px-4 py-2 text-xl font-bold text-pink-400 uppercase duration-150 hover:bg-pink-200 sm:text-2xl'>
          Zobrazit menu
          <ArrowRightCircleIcon className='inline-block h-6 w-6 text-pink-400 sm:h-7 sm:w-7' />
        </Link>
      </div>
    </motion.section>
  );
}
