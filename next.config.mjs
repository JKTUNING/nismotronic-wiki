/** @type {import('next').NextConfig} */
// STATIC_EXPORT=1 builds a static `out/` directory for Cloudflare Pages.
// The default build stays `standalone` for the existing Docker image.
const staticExport = process.env.STATIC_EXPORT === '1'

// Production policy. Dev adds 'unsafe-eval' for the Next.js dev server.
// Cloudflare Pages reads the same production policy from public/_headers.
function contentSecurityPolicy(isProd) {
  const scriptSrc = isProd ? "'self' 'unsafe-inline' https://static.cloudflareinsights.com" : "'self' 'unsafe-inline' 'unsafe-eval' https://static.cloudflareinsights.com"
  const directives = [
    "default-src 'self'",
    "base-uri 'self'",
    "form-action 'self'",
    "frame-ancestors 'none'",
    "object-src 'none'",
    `script-src ${scriptSrc}`,
    "style-src 'self' 'unsafe-inline'",
    "img-src 'self' data: blob:",
    "font-src 'self'",
    "connect-src 'self' https://cloudflareinsights.com",
    'frame-src https://www.youtube.com https://www.youtube-nocookie.com',
    "media-src 'self'",
    "worker-src 'self'"
  ]

  if (isProd) {
    directives.push('upgrade-insecure-requests')
  }

  return directives.join('; ')
}

const nextConfig = {
  poweredByHeader: false,
  output: staticExport ? 'export' : 'standalone'
}

// Static export has no image optimizer. Leaving remotePatterns unset on the
// Node server blocks /_next/image from fetching arbitrary remote URLs.
if (staticExport) {
  nextConfig.images = { unoptimized: true }
} else {
  nextConfig.headers = async () => {
    const isProd = process.env.NODE_ENV === 'production'
    const headers = [
      { key: 'Content-Security-Policy', value: contentSecurityPolicy(isProd) },
      { key: 'X-Content-Type-Options', value: 'nosniff' },
      { key: 'X-Frame-Options', value: 'DENY' },
      { key: 'Referrer-Policy', value: 'strict-origin-when-cross-origin' },
      { key: 'Permissions-Policy', value: 'camera=(), microphone=(), geolocation=(), payment=(), usb=()' },
      { key: 'X-DNS-Prefetch-Control', value: 'off' },
      { key: 'Cross-Origin-Opener-Policy', value: 'same-origin' },
      { key: 'Cross-Origin-Resource-Policy', value: 'same-origin' }
    ]

    if (isProd) {
      headers.push({
        key: 'Strict-Transport-Security',
        value: 'max-age=63072000; includeSubDomains'
      })
    }

    return [{ source: '/:path*', headers }]
  }
}

export default nextConfig
