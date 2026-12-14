import { defineConfig } from 'cypress'

// Runs against a running dev/preview server: CYPRESS_BASE_URL overrides the default (docker compose: port 80).
export default defineConfig({
    e2e: {
        baseUrl: process.env.CYPRESS_BASE_URL || 'http://localhost'
    }
})
