import FormSection from './sections/FormSection';
import InfoSection from './sections/InfoSection';
import TitleSection from './sections/TitleSection';
import { Metadata } from 'next';

// Page metadata
export const metadata: Metadata = {
  title: 'Kontakt | Zmrzlina na kolech',
};

/**
 * Contact page component
 */
export default function Page() {
  return (
    <main className='px-4 py-48 sm:px-6 md:px-8'>
      <TitleSection />
      <FormSection />
      <InfoSection />
    </main>
  );
}
