const path = require('path');

const nextConfig = {
  trailingSlash: true,
  images: {
    domains: ["localhost"], // Optional but ok
    remotePatterns: [
      // ✅ Django local images
      {
        protocol: "http",
        hostname: "localhost",
        port: "8000",
        pathname: "/images/**",
      },

      // ✅ Sanity CDN (your existing config)
      {
        protocol: "https",
        hostname: "cdn.sanity.io",
        port: "",
        pathname: "/**",
      },
    ],
  },

  webpack: (config) => {
    config.resolve.alias['@'] = path.resolve(__dirname, 'app');
    return config;
  },
};

module.exports = nextConfig;
