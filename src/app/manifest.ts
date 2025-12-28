import { MetadataRoute } from 'next';

/**
 * Function to generate a web app manifest file
 */
export default function Manifest(): MetadataRoute.Manifest {
  return {
    name: 'Zmrzlina na kolech',
    short_name: 'Zmrzlina na kolech',
    description:
      'Pojízdná zmrzlina na svatby, firemní akce i festivaly. Poctivá řemeslná zmrzlina z kvalitních surovin, stylový stánek a spolehlivý servis kdekoliv v ČR.',
    start_url: '/',
    display: 'browser',
    background_color: '#fafafa',
    theme_color: '#fafafa',
    icons: [
      {
        src: '/web-app-manifest-192x192.png',
        sizes: '192x192',
        type: 'image/png',
        purpose: 'maskable',
      },
      {
        src: '/web-app-manifest-512x512.png',
        sizes: '512x512',
        type: 'image/png',
        purpose: 'maskable',
      },
    ],
  };
}
