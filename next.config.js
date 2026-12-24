/** @type {import('next').NextConfig} */
const nextConfig = {
  images: {
    qualities: [75, 95],
  },
  async redirects() {
    return [{ source: "/projects", destination: "/", permanent: false }];
  },
};

module.exports = nextConfig;
