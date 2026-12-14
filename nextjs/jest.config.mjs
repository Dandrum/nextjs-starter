import nextJest from 'next/jest.js'

const createJestConfig = nextJest({
    // Path to the Next.js app - lets next/jest load next.config.js and handle SWC transforms, CSS Modules,
    // image/font mocking, etc.
    dir: './'
})

/** @type {import('jest').Config} */
const customJestConfig = {
    setupFilesAfterEnv: [ '<rootDir>/jest.setup.js' ],
    testEnvironment: 'jsdom',
    testPathIgnorePatterns: [ '<rootDir>/node_modules/', '<rootDir>/cypress/', '<rootDir>/.next/' ],
    moduleNameMapper: {
        '^@/(.*)$': '<rootDir>/src/$1'
    },
    clearMocks: true
}

export default createJestConfig(customJestConfig)
