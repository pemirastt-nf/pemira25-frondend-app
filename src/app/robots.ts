import { MetadataRoute } from 'next';

export default function robots(): MetadataRoute.Robots {
     const baseUrl = 'https://web.oktaa.my.id/pemirasttnf-25'; // Primary Domain

     return {
          rules: {
               userAgent: '*',
               allow: '/pemirasttnf-25/',
               disallow: ['/pemirasttnf-25/api/', '/pemirasttnf-25/private/'], // Protect API routes from crawlers (though usually not issue in Next App Router unless exposed)
          },
          sitemap: `${baseUrl}/sitemap.xml`,
     };
}
