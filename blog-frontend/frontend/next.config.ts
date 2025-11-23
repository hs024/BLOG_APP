import type { NextConfig } from "next";

// export default nextConfig;
/** @type {import('next').NextConfig} */
const nextConfig = {
  images: {
    domains: ["res.cloudinary.com", "localhost"],
  },
};

module.exports = nextConfig;
