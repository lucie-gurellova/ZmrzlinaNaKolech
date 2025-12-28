'use client';

import IceCream from '@/app/menu/components/IceCream';
import { iceCreams } from '@/data/ice-creams.data';

import { motion } from 'framer-motion';

/**
 * Ice creams section component at menu page
 */
export default function IceCreamsSection() {
  return (
    <section className='mx-auto grid max-w-7xl grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-3'>
      {iceCreams.map((iceCream, i) => (
        <motion.div
          key={i}
          initial={{ opacity: 0, y: 20, scale: 0.9 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          transition={{ type: 'spring', duration: 0.5, delay: i * 0.1 }}>
          <IceCream iceCream={iceCream} />
        </motion.div>
      ))}
    </section>
  );
}
