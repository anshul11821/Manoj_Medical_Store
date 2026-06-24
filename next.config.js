/** @type {import('next').NextConfig} */
const nextConfig = {
  // Allow remote image URLs (products can use an external imageUrl instead of an upload).
  images: {
    remotePatterns: [
      { protocol: "https", hostname: "**" },
      { protocol: "https", hostname: "res.cloudinary.com" },
    ],
  },
};

module.exports = nextConfig;
