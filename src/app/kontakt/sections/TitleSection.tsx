'use client';

import { motion } from 'framer-motion';

/**
 * Title section component at contact page
 */
export default function TitleSection() {
  return (
    <motion.section
      initial={{ opacity: 0, y: 20, scale: 0.9 }}
      animate={{ opacity: 1, y: 0, scale: 1 }}
      transition={{ type: 'spring', duration: 0.5 }}
      className='mb-16 text-center'>
      <h1 className='text-6xl font-black text-pink-400 sm:text-5xl md:text-7xl'>
        Kontakt a objednávka
      </h1>
      <p className='mx-auto mt-6 max-w-3xl text-xl text-pink-300 sm:text-2xl'>
        Vyplňte objednávkový formulář a my se vám co nejdříve ozveme.
      </p>
    </motion.section>
  );
}
