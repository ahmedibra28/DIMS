/** @type {import('next').NextConfig} */
const nextConfig = {
  output: process.env.DIMS_STANDALONE_BUILD === '1' ? 'standalone' : undefined,
  reactStrictMode: false,
  images: {
    remotePatterns: [
      {
        protocol: 'https',
        hostname: 'ahmedibra.com',
      },
      {
        protocol: 'https',
        hostname: 'github.com',
      },
      {
        protocol: 'https',
        hostname: 'ui-avatars.com',
      },
      {
        protocol: 'https',
        hostname: 'media.sahalbook.com',
      },
      {
        protocol: 'https',
        hostname: 'sahalbook.sgp1.cdn.digitaloceanspaces.com',
      }
    ],
  },
}

module.exports = nextConfig
