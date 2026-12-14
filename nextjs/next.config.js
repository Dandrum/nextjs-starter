//Info  https://content-security-policy.com/

const cspConfig = {
    defaultDomain: process.env.CSP_DEFAULT_DOMAIN,
    connectDomains: process.env.CSP_API_DOMAINS,
    scriptDomains: process.env.CSP_SCRIPT_DOMAINS,
    imageDomains: process.env.CSP_IMAGE_DOMAINS,
    styleDomains: process.env.CSP_STYLE_DOMAINS,
    frameDomains: process.env.CSP_FRAME_DOMAINS,
    frameAncestorsDomains: process.env.CSP_FRAME_ANCESTORS_DOMAINS
}

let prod = process.env.APP_ENV === 'production'

function getCsp() {
    let csp = `default-src 'self' ${cspConfig.defaultDomain || ''};`
    csp += 'base-uri \'self\';'
    csp += 'form-action \'self\';'
    csp += `connect-src 'self' ${cspConfig.connectDomains || ''};`
    csp += `frame-src 'self' ${cspConfig.frameDomains || ''};`
    csp += `frame-ancestors 'self' ${cspConfig.frameAncestorsDomains || ''};`
    csp += `script-src 'self' 'unsafe-inline' ${cspConfig.scriptDomains || ''} ${prod ? '' : '\'unsafe-eval\''};` // NextJS requires 'unsafe-eval' in dev (faster source maps)
    csp += `style-src 'self' 'unsafe-inline' data: ${cspConfig.styleDomains || ''};` // NextJS requires 'unsafe-inline'
    csp += `img-src 'self' data: blob: ${cspConfig.imageDomains || ''} ;`
    csp += 'object-src \'self\';'
    csp += 'font-src \'self\';'
    csp += 'worker-src blob:;'

    return csp
}

const securityHeaders = [
    {
        key: 'X-DNS-Prefetch-Control',
        value: 'on'
    },
    {
        key: 'Strict-Transport-Security',
        value: 'max-age=63072000; includeSubDomains; preload'
    },
    {
        key: 'X-XSS-Protection',
        value: '1; mode=block'
    },
    {
        key: 'X-Content-Type-Options',
        value: 'nosniff'
    },
    {
        key: 'Referrer-Policy',
        value: 'strict-origin-when-cross-origin'
    },
    {
        key: prod ? 'Content-Security-Policy' : 'Content-Security-Policy-Report-Only',
        value: getCsp()
    }
]

/**
 * @type {import('next').NextConfig}
 */
const nextConfig = {
    compress: true,
    generateEtags: true,
    reactStrictMode: true,
    crossOrigin: 'anonymous',
    poweredByHeader: false,
    productionBrowserSourceMaps: false,
    compiler: prod ? { removeConsole: { exclude: [ 'error' ] } } : {},
    images: {
        formats: [ 'image/avif', 'image/webp' ],
        remotePatterns: [
            {
                protocol: 'http',
                hostname: 'localhost'
            }
        ]
    },
    async headers() {
        return [ {
            // Apply these headers to all routes in your application.
            source: '/(.*)',
            headers: securityHeaders
        } ]
    },
    // Turbopack is the default bundler in Next 16 (a custom `webpack` config would fail the build)
    turbopack: {
        rules: {
            '*.svg': {
                loaders: [ '@svgr/webpack' ],
                as: '*.js'
            }
        }
    }
}

module.exports = nextConfig
