import createNextIntlPlugin from 'next-intl/plugin';

const withNextIntl = createNextIntlPlugin('./src/i18n/request.ts');

/**
 * @type {import('next').NextConfig}
 */

const isStaticExport = 'false';

const nextConfig = {
  trailingSlash: true,
  // Next har `dev` da AGENTS.md yaratmasin
  agentRules: false,
  experimental: { agentUpgrade: false },
  basePath: process.env.NEXT_PUBLIC_BASE_PATH,
  env: {
    BUILD_STATIC_EXPORT: isStaticExport,
  },
  modularizeImports: {
    '@mui/icons-material': {
      transform: '@mui/icons-material/{{member}}',
    },
    '@mui/material': {
      transform: '@mui/material/{{member}}',
    },
    '@mui/lab': {
      transform: '@mui/lab/{{member}}',
    },
  },
  async headers() {
    return [
      {
        source: '/:path*',
        headers: [
          // Faqat Telegram Web iframe ichida ochishi mumkin
          {
            key: 'Content-Security-Policy',
            value: "frame-ancestors 'self' https://web.telegram.org",
          },
        ],
      },
    ];
  },
  async redirects() {
    return [
      { source: '/:locale(uz|ru|en)', destination: '/:locale/dashboard/', permanent: false },
      // Til qo'shilishidan oldingi havolalar proxy'da /uz/... ga o'tadi
    ];
  },
  // Dockerfile shu bilan faqat kerakli fayllarni yig'adi
  ...(process.env.BUILD_STANDALONE === 'true' && {
    output: 'standalone',
  }),
  ...(isStaticExport === 'true' && {
    output: 'export',
  }),
};

export default withNextIntl(nextConfig);
