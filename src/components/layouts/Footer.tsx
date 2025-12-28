import Link from 'next/link';

/**
 * Footer component
 */
export default function Footer() {
  return (
    <footer className='w-full bg-pink-50 text-center font-bold'>
      <div className='mx-auto flex max-w-7xl flex-col items-center justify-between p-4 md:flex-row'>
        {/* Copyright */}
        <p className='text-pink-400'>&copy; {new Date().getFullYear()} - Zmrzlina na kolech</p>

        {/* All rights reserved */}
        <p className='text-pink-400'>
          Veškeré obrázky a texty generovalo{' '}
          <Link href='https://chatgpt.com' target='_blank' className='underline'>
            ChatGPT
          </Link>{' '}
          a{' '}
          <Link href='https://gemini.google.com' target='_blank' className='underline'>
            Gemini
          </Link>
        </p>
      </div>
    </footer>
  );
}
