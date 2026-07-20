/** @type {import('next').NextConfig} */
const nextConfig = {
  images: {
    unoptimized: true,
  },
  output: 'export',
  basePath: '/portfolio',
  assetPrefix: '/portfolio/',
}

module.exports = nextConfig
