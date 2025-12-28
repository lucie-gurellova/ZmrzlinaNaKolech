'use client';

import { motion } from 'framer-motion';
import Image from 'next/image';

/**
 * About section component at about us page
 */
export default function AboutSection() {
  return (
    <motion.section
      initial={{ opacity: 0, y: 20, scale: 0.9 }}
      animate={{ opacity: 1, y: 0, scale: 1 }}
      transition={{ type: 'spring', duration: 0.5 }}
      className='mx-auto max-w-7xl items-center gap-16 py-48 sm:py-32 md:grid md:min-h-screen md:grid-cols-2 md:py-0'>
      <div className='flex flex-col justify-center'>
        {/* Title */}
        <p className='text-4xl text-pink-300 sm:text-5xl md:text-6xl'>Přečtěte si</p>
        <h1 className='mt-4 text-5xl leading-tight font-black text-pink-400 sm:text-7xl md:text-9xl'>
          O nás
        </h1>

        {/* Description */}
        <p className='mt-8 text-2xl font-medium text-pink-400 sm:text-3xl'>
          Naše zmrzlina na kolech vznikla v roce 2021 z touhy přinést lidem radost a osvěžení na
          každém kroku. Vyrábíme ji s láskou z těch nejlepších surovin, s důrazem na kvalitu a
          originální příchutě, které potěší malé i velké.
        </p>
        <p className='mt-6 text-xl font-medium text-pink-300 sm:text-2xl'>
          Od prvního dne jsme se snažili vytvořit koncept, který spojuje tradiční domácí receptury
          se zábavou a pohybem - a tak vznikla zmrzlina na kolech. Přijďte ochutnat, co jsme pro vás
          připravili!
        </p>
      </div>

      {/* Image */}
      <Image
        src='/assets/about/title.png'
        alt='Zmrzlina na kolech'
        width={600}
        height={600}
        className='mx-auto mt-8 h-auto w-full md:mt-0'
      />
    </motion.section>
  );
}
