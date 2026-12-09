/** @type {import('next').NextConfig} */
const nextConfig = {
  // Sitio estático: se puede alojar en Cloudflare Pages, Netlify, GitHub Pages o cualquier hosting plano.
  output: 'export',
  trailingSlash: true,
  // En GitHub Pages el sitio vive en /<repo>/. El workflow define NEXT_PUBLIC_BASE_PATH.
  basePath: process.env.NEXT_PUBLIC_BASE_PATH ?? '',
  images: { unoptimized: true },
};

export default nextConfig;
