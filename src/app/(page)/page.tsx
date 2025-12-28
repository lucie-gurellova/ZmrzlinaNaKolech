import MenuSection from './sections/MenuSection';
import TitleSection from './sections/TitleSection';
import WhyUsSection from './sections/WhyUsSection';
import { Metadata } from 'next';

// Page metadata
export const metadata: Metadata = {
  title: 'Domů | Zmrzlina na kolech',
};

/**
 * Home page component
 */
export default function Page() {
  return (
    <main className='pt-26'>
      <TitleSection />
      <WhyUsSection />
      <MenuSection />
    </main>
  );
}
