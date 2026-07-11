import { MetadataRoute } from 'next';

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: 'e-quadbike.co.uk - Premium Electric Quad Bikes',
    short_name: 'e-quadbike',
    description: 'Discover premium electric quad bikes for adults, kids, and off-road adventures.',
    start_url: '/',
    display: 'standalone',
    background_color: '#ffffff',
    theme_color: '#020817',
    icons: [
      {
        src: '/icon-192x192.png',
        sizes: '192x192',
        type: 'image/png',
      },
      {
        src: '/icon-512x512.png',
        sizes: '512x512',
        type: 'image/png',
      },
    ],
  };
}
