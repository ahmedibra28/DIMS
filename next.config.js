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
        hostname: 'pub-66c18af2921b49098c16b34249511c1f.r2.dev',
      },
      {
        protocol: 'https',
        hostname: 'sahalbook.sgp1.cdn.digitaloceanspaces.com',
      },
    ],
  },
}

module.exports = nextConfig
