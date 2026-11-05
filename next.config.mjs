import createMDX from '@next/mdx';

const nextConfig = {
  poweredByHeader: false,
  pageExtensions: ['ts', 'tsx', 'mdx'],
  turbopack: { root: process.cwd() },
};

export default createMDX({})(nextConfig);
