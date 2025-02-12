const path = require('path');

/** @type {import('next').NextConfig} */
const nextConfig = {
  trailingSlash: true, // Helps with static hosting 404 issues, you can keep this if needed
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
