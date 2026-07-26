import { defineConfig } from 'astro/config';
import tailwindcss from '@tailwindcss/vite';

export default defineConfig({
    vite: {
        plugins: [
            tailwindcss()
        ]
    },
    server: {
        host: 'localhost',
        port: 3000
    },
    site: 'https://loki0b.github.io',
    base: 'loki0b-site'
});