import { getAppUrl } from '@/functions/config.functions';

import { MetadataRoute } from 'next';

/**
 * Function to generate a robots.txt file
 */
export default function Robots(): MetadataRoute.Robots {
  const appUrl = getAppUrl();

  return {
    rules: {
      userAgent: '*',
      allow: '/',
      disallow: [],
    },
    sitemap: `${appUrl}/sitemap.xml`,
    host: appUrl,
  };
}
