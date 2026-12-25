/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: true,
  async redirects() {
    return [
      { source: "/he", destination: "/", permanent: false },
      { source: "/en", destination: "/?lang=en", permanent: false },
    ];
  },
};

module.exports = nextConfig;
