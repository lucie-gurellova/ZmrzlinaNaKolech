import IceCreamsSection from './sections/IceCreamsSection';
import TitleSection from './sections/TitleSection';
import { Metadata } from 'next';

// Page metadata
export const metadata: Metadata = {
  title: 'Menu | Zmrzlina na kolech',
};

/**
 * Menu of ice creams page component
 */
export default function Page() {
  return (
    <main className='mx-auto max-w-7xl px-4 py-48 sm:px-6 md:px-8'>
      <TitleSection />
      <IceCreamsSection />
    </main>
  );
}
