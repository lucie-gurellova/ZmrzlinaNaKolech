import { IceCream as IceCreamType } from '@/types/ice-cream.types';

import Image from 'next/image';
import Link from 'next/link';

interface Props {
  iceCream: IceCreamType;
}

/**
 * Ice cream in the menu component
 */
export default function IceCream({ iceCream }: Props) {
  return (
    <Link
      href={`/menu/${iceCream.slug}`}
      className='flex flex-col items-center rounded-2xl bg-pink-50 p-6 text-center transition-transform duration-300 hover:scale-105'>
      {/* Ice cream image */}
      <Image
        width={160}
        height={160}
        src={iceCream.imageUrl}
        alt={iceCream.name}
        className='mb-4 h-40 w-40 rounded-full object-cover'
      />

      {/* Name */}
      <h3 className='text-2xl font-bold text-pink-500'>{iceCream.name}</h3>

      {/* Description & Price */}
      <p className='mt-2 font-bold text-pink-400'>{iceCream.description}</p>
      <p className='mt-4 font-semibold text-pink-500'>{iceCream.priceCzk} Kč</p>

      {/* Vegan badge */}
      {iceCream.isVegan && (
        <span className='mt-2 inline-block rounded-full bg-green-200 px-2 py-1 text-sm font-medium text-green-800'>
          Vegan
        </span>
      )}
    </Link>
  );
}
