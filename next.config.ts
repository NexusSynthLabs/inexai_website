import type { NextConfig } from 'next';

const nextConfig: NextConfig = {
  reactStrictMode: true,
  poweredByHeader: false,
  // Uncomment to emit a fully static site into ./out (no Node server needed):
  // output: 'export',
};

export default nextConfig;
