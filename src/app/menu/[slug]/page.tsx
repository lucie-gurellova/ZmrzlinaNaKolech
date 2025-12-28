import { getIceCream } from '@/functions/ice-cream.functions';

import DetailsSection from './sections/DetailsSection';
import { Metadata } from 'next';
import { notFound } from 'next/navigation';

// Props interface
interface Props {
  params: Promise<{ slug: string }>;
}

// Page metadata
export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;

  const iceCream = getIceCream(slug);

  if (!iceCream) {
    return {
      title: 'Zmrzlina nenalezena | Zmrzlina na kolech',
    };
  }

  return {
    title: `${iceCream.name} | Zmrzlina na kolech`,
  };
}

/**
 * Ice cream page component
 */
export default async function Page({ params }: Props) {
  const { slug } = await params;
  const iceCream = getIceCream(slug);

  if (!iceCream) return notFound();

  return (
    <main className='min-h-screen px-4 sm:px-6 md:px-8'>
      <DetailsSection iceCream={iceCream} />
    </main>
  );
}
