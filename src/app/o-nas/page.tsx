import AboutSection from './sections/AboutSection';
import { Metadata } from 'next';

// Page metadata
export const metadata: Metadata = {
  title: 'O nás | Zmrzlina na kolech',
};

/**
 * About us page component
 */
export default function Page() {
  return (
    <main className='min-h-screen px-4 sm:px-6 md:px-8'>
      <AboutSection />
    </main>
  );
}
