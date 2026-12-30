/** @type {import('next').NextConfig} */
const nextConfig = {
  images: {
    unoptimized: true,
  },
  async redirects() {
    return [
      {
        source: '/tuorpackages',
        destination: '/tourpackages',
        permanent: true,
      },
      {
        source: '/tuorpackage',
        destination: '/tourpackages',
        permanent: true,
      },
    ]
  },
}

export default nextConfig
