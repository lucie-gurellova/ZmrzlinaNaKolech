import { iceCreams } from '@/data/ice-creams.data';
import { getAppUrl } from '@/functions/config.functions';

import { MetadataRoute } from 'next';

/**
 * Function to generate a sitemap file
 */
export default function Sitemap(): MetadataRoute.Sitemap {
  const appUrl = getAppUrl();
  const iceCreamUrls = iceCreams.map((iceCream) => ({
    url: `${appUrl}/menu/${iceCream.slug}`,
    lastModified: new Date(),
    changeFrequency: 'monthly' as
      | 'monthly'
      | 'always'
      | 'hourly'
      | 'daily'
      | 'weekly'
      | 'yearly'
      | 'never',
    priority: 0.8,
  }));

  return [
    {
      url: appUrl,
      lastModified: new Date(),
      changeFrequency: 'monthly',
      priority: 1.0,
    },
    {
      url: `${appUrl}/o-nas`,
      lastModified: new Date(),
      changeFrequency: 'monthly',
      priority: 0.9,
    },
    {
      url: `${appUrl}/menu`,
      lastModified: new Date(),
      changeFrequency: 'monthly',
      priority: 0.9,
    },
    {
      url: `${appUrl}/kontakt`,
      lastModified: new Date(),
      changeFrequency: 'monthly',
      priority: 0.9,
    },
    ...iceCreamUrls,
  ];
}
