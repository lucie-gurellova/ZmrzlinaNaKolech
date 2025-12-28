'use client';

import { ArrowRightCircleIcon } from '@heroicons/react/24/solid';
import { motion } from 'framer-motion';
import Link from 'next/link';

/**
 * Why us section component at home page
 */
export default function WhyUsSection() {
  return (
    <section className='bg-orange-50 py-24 sm:py-32'>
      <motion.div
        initial={{ opacity: 0, y: 20, scale: 0.9 }}
        animate={{ opacity: 1, y: 0, scale: 1 }}
        transition={{ type: 'spring', duration: 0.5, delay: 0.1 }}
        className='mx-auto max-w-7xl px-4 text-center sm:px-6 md:px-8'>
        {/* Section title */}
        <h2 className='text-4xl font-bold text-orange-500 sm:text-5xl md:text-6xl'>
          Proč si vybrat právě nás?
        </h2>

        {/* Section description */}
        <p className='mx-auto mt-6 max-w-3xl text-xl font-medium text-orange-400 sm:mt-8 sm:text-2xl'>
          Naše zmrzlina je připravována z těch nejlepších surovin a každý den nabízíme nové
          příchutě. Přijďte si k nám pro sladkou radost, která potěší všechny smysly – od dětí po
          dospělé.
        </p>

        {/* Link to contact page */}
        <Link
          href='/kontakt'
          className='mt-8 inline-flex items-center gap-x-3 rounded-full bg-orange-400 px-6 py-3 text-xl font-bold text-white duration-150 hover:bg-orange-500 sm:mt-12 sm:text-2xl'>
          Objednat zmrzlinu
          <ArrowRightCircleIcon className='h-6 w-6 sm:h-7 sm:w-7' />
        </Link>
      </motion.div>
    </section>
  );
}
