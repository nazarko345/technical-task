/** @type {import('next').NextConfig} */
const nextConfig = {
  images: {
    domains: ["ftp.goit.study"],
  },
  outputFileTracingRoot: __dirname, 
};

module.exports = nextConfig;
