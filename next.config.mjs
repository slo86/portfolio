import createMDX from '@next/mdx';

const nextConfig = {
  poweredByHeader: false,
  pageExtensions: ['ts', 'tsx', 'mdx'],
  turbopack: { root: process.cwd() },
  async redirects() {
    return [{ source: '/en/:path*', destination: '/:path*', permanent: true }];
  },
  async rewrites() {
    return {
      beforeFiles: [
        { source: '/', destination: '/en' },
        { source: '/projects/:path*', destination: '/en/projects/:path*' },
      ],
    };
  },
};

export default createMDX({})(nextConfig);
