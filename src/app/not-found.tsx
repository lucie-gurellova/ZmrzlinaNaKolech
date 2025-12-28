import TitleSection from './(not-found)/sections/TitleSection';
import { Metadata } from 'next';

// Page metadata
export const metadata: Metadata = {
  title: '404 Nenalezeno | Zmrzlina na kolech',
};

/**
 * Not found page component
 */
export default function Page() {
  return (
    <main className='min-h-screen px-4 sm:px-6 md:px-8'>
      <TitleSection />
    </main>
  );
}
