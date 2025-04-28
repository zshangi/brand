const path = require('path');

/** @type {import('next').NextConfig} */
const nextConfig = {
  // output: 'export',  <-- REMOVE or COMMENT this line ❌
  trailingSlash: true,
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
