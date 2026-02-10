import { MetadataRoute } from 'next'

export default function manifest(): MetadataRoute.Manifest {
    return {
        name: 'The Araku Cafe',
        short_name: 'Araku Cafe',
        description: 'Premium dining experience in Tata Nagar, Tirupati. Authentic biryanis, gourmet coffee, and luxury ambiance.',
        start_url: '/',
        display: 'standalone',
        background_color: '#1a4d2e',
        theme_color: '#1a4d2e',
        icons: [
            {
                src: '/favicon.ico',
                sizes: 'any',
                type: 'image/x-icon',
            },
        ],
    }
}
