'use client';

import { motion } from 'framer-motion';

/**
 * Info section component at contact page
 */
export default function InfoSection() {
  return (
    <motion.section
      initial={{ opacity: 0, y: 20, scale: 0.9 }}
      animate={{ opacity: 1, y: 0, scale: 1 }}
      transition={{ type: 'spring', duration: 0.5, delay: 0.2 }}
      className='mx-auto mt-16 max-w-4xl text-center text-lg text-pink-400 sm:text-xl'>
      <p>IČO: 12345678</p>
      <p>Email: info@zmrzlinanakolech.cz</p>
      <p>Telefon: +420 123 456 789</p>
    </motion.section>
  );
}
