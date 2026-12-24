/** @type {import('next').NextConfig} */
const nextConfig = {
  experimental: {
    appDir: true,
    serverActions: true,
  },
  async redirects() {
    return [{ source: "/projects", destination: "/", permanent: false }];
  },
};

module.exports = nextConfig;
