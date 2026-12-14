'use client'
import NextError from 'next/error'

export default function GlobalError() {
    return (
        <html lang="de">
        <body>
        {/* This is the default Next.js error component but it doesn't allow omitting the statusCode property yet. */}
        <NextError statusCode={0} />
        </body>
        </html>
    )
}
