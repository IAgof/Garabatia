/** @type {import('next').NextConfig} */
const nextConfig = {
  // Sitio estático: se puede alojar en Cloudflare Pages, Netlify, GitHub Pages o cualquier hosting plano.
  output: 'export',
  trailingSlash: true,
  images: { unoptimized: true },
};

export default nextConfig;
