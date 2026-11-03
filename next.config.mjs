import createMDX from '@next/mdx';

const nextConfig = {
  output: 'standalone',
  poweredByHeader: false,
  pageExtensions: ['ts', 'tsx', 'mdx'],
  turbopack: { root: process.cwd() },
};

export default createMDX({})(nextConfig);
