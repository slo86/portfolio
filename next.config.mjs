import createMDX from '@next/mdx';

const nextConfig = {
  poweredByHeader: false,
  pageExtensions: ['ts', 'tsx', 'mdx'],
  turbopack: { root: process.cwd() },
  async redirects() {
    return [
      { source: '/ru', destination: '/', permanent: true },
      { source: '/ru/:path+', destination: '/:path+', permanent: true },
      {
        source: '/projects/relay',
        destination: '/projects/get-content',
        permanent: true,
      },
      {
        source: '/en/projects/relay',
        destination: '/en/projects/get-content',
        permanent: true,
      },
    ];
  },
  async rewrites() {
    return {
      beforeFiles: [
        { source: '/', destination: '/ru' },
        { source: '/projects/:path*', destination: '/ru/projects/:path*' },
      ],
    };
  },
};

export default createMDX({})(nextConfig);
