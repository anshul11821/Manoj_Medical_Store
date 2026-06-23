/** @type {import('next').NextConfig} */
const nextConfig = {
  // Allow remote image URLs (products can use an external imageUrl instead of an upload).
  images: {
    remotePatterns: [{ protocol: "https", hostname: "**" }],
  },
};

module.exports = nextConfig;
