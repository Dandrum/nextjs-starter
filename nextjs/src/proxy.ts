import { type NextRequest, type NextResponse } from 'next/server'
import { i18nRouter } from 'next-i18n-router'
import settings from '@/utils/i18/settings'

export const config = {
    // matcher: '/:lng*'
    matcher: [ '/((?!api|_next/static|_next/image|assets|favicon.ico|sw.js).*)' ]
}

// Next 16: `middleware.ts` was renamed to `proxy.ts` (Node.js runtime only)
export function proxy(req: NextRequest): NextResponse {
    return i18nRouter(req, settings)
}
