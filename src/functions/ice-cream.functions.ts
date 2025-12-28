import { iceCreams } from '@/data/ice-creams.data';
import { IceCream } from '@/types/ice-cream.types';

/**
 * Function to get an ice cream from the list by its slug
 */
export const getIceCream = (slug: string): IceCream | undefined => {
  return iceCreams.find((iceCream) => iceCream.slug === slug);
};
