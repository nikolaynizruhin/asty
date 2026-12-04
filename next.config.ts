import type { NextConfig } from "next"
import createNextIntlPlugin from 'next-intl/plugin'

const nextConfig: NextConfig = {
  cacheComponents: true,
  partialPrefetching: true,
  experimental: {
    agentUpgrade: "latest",
  },
}

const withNextIntl = createNextIntlPlugin(
  './lib/i18n/request.ts'
);

export default withNextIntl(nextConfig);
