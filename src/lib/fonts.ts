import localFont from 'next/font/local';

const manrope = localFont({
  src: [
    {
      path: '../../node_modules/@fontsource-variable/manrope/files/manrope-cyrillic-wght-normal.woff2',
    },
    {
      path: '../../node_modules/@fontsource-variable/manrope/files/manrope-latin-wght-normal.woff2',
    },
  ],
  variable: '--font-manrope',
  weight: '200 800',
  style: 'normal',
  display: 'block',
  preload: true,
});

const onest = localFont({
  src: [
    {
      path: '../../node_modules/@fontsource-variable/onest/files/onest-cyrillic-wght-normal.woff2',
    },
    {
      path: '../../node_modules/@fontsource-variable/onest/files/onest-latin-wght-normal.woff2',
    },
  ],
  variable: '--font-onest',
  weight: '100 900',
  style: 'normal',
  display: 'block',
  preload: true,
});

export const portfolioFontVariables = `${manrope.variable} ${onest.variable}`;
