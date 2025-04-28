const path = require('path');

/** @type {import('next').NextConfig} */
const nextConfig = {
  output: 'export', // Ensure static export
  trailingSlash: true, // Helps with static hosting 404 issues
  images: {
    domains: ["localhost"],
    remotePatterns: [
      {
        protocol: "https",
        hostname: "cdn.sanity.io",
        port: "",
      },
    ],
  },
  webpack: (config) => {
    config.resolve.alias['@'] = path.resolve(__dirname, 'app');
    return config;
  },
};

module.exports = nextConfig;
