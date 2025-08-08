import type { NextConfig } from 'next'

const config: NextConfig = {
  experimental: {
    serverActions: true,
  },
  webpack: (config) => {
    config.externals.push({
      puppeteer: 'require("puppeteer")',
    })
    return config
  },
}

export default config