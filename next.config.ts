import createMDX from '@next/mdx';
import type { NextConfig } from 'next';

const nextConfig: NextConfig = {
  output: 'standalone',
  poweredByHeader: false,
  pageExtensions: ['ts', 'tsx', 'mdx'],
  turbopack: { root: process.cwd() },
};

export default createMDX({})(nextConfig);
