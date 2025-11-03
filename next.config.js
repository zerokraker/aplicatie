/** @type {import('next').NextConfig} */
const nextConfig = {
  output: 'export',           // permite generarea site-ului static
  trailingSlash: true,        // important pentru Apache/cPanel (rutele devin /folder/index.html)
  eslint: {
    ignoreDuringBuilds: true, // ignoră erorile eslint la build
  },
  images: {
    unoptimized: true,        // evită optimizarea next/image (nu merge pe export static)
  },
};

module.exports = nextConfig;
