'use client';

import { IceCream } from '@/types/ice-cream.types';

import { ArrowRightCircleIcon } from '@heroicons/react/24/solid';
import { motion } from 'framer-motion';
import Image from 'next/image';
import Link from 'next/link';

// Props interface
interface Props {
  iceCream: IceCream;
}

/**
 * Details section component at ice cream page
 */
export default function DetailsSection({ iceCream }: Props) {
  return (
    <motion.section
      initial={{ opacity: 0, y: 20, scale: 0.9 }}
      animate={{ opacity: 1, y: 0, scale: 1 }}
      transition={{ type: 'spring', duration: 0.5 }}
      className='mx-auto max-w-7xl items-center gap-16 py-48 sm:py-32 md:grid md:min-h-screen md:grid-cols-2 md:py-0'>
      <div className='flex flex-col justify-center'>
        {/* Back to menu link */}
        <Link href='/menu' className='text-lg text-pink-400 underline'>
          Zpět na menu
        </Link>

        {/* Name */}
        <h1 className='mt-8 text-5xl leading-tight font-black text-pink-400 sm:text-6xl md:text-7xl'>
          {iceCream.name}
        </h1>

        {/* Description and price */}
        <p className='mt-6 max-w-xl text-xl text-pink-300 sm:text-2xl'>{iceCream.description}</p>
        <p className='mt-4 text-2xl font-semibold text-pink-500'>Cena: {iceCream.priceCzk} Kč</p>

        {/* Vegan label */}
        {iceCream.isVegan && (
          <span className='mt-2 inline-block w-max rounded-full bg-green-200 px-2 py-1 text-sm font-medium text-green-800'>
            Vegan
          </span>
        )}

        {/* Allergens */}
        {iceCream.allergens.length > 0 && (
          <p className='mt-2 text-sm text-pink-400'>Alergeny: {iceCream.allergens.join(', ')}</p>
        )}

        {/* Order ice cream */}
        <Link
          href='/kontakt'
          className='mt-8 inline-flex w-max items-center gap-x-3 rounded-full bg-pink-100 px-6 py-3 text-xl font-bold text-pink-400 uppercase duration-150 hover:bg-pink-200 sm:text-2xl'>
          Objednat zmrzlinu
          <ArrowRightCircleIcon className='h-6 w-6 text-pink-400' />
        </Link>
      </div>

      {/* Ice cream image */}
      <div className='mt-8 flex justify-center md:mt-0'>
        <Image
          src={iceCream.imageUrl}
          alt={iceCream.name}
          width={600}
          height={600}
          className='w-full max-w-md rounded-3xl'
        />
      </div>
    </motion.section>
  );
}
