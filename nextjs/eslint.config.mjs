import { defineConfig, globalIgnores } from 'eslint/config'
import nextVitals from 'eslint-config-next/core-web-vitals'
import nextTs from 'eslint-config-next/typescript'
import jsxA11y from 'eslint-plugin-jsx-a11y'

// eslint-config-next already registers the react, react-hooks, import, jsx-a11y, @next/next and typescript-eslint
// plugins - only rules are configured here.
export default defineConfig([
    ...nextVitals,
    ...nextTs,
    globalIgnores([ '.next/**', 'out/**', 'build/**', 'coverage/**', 'next-env.d.ts' ]),
    {
        rules: {
            ...jsxA11y.flatConfigs.recommended.rules,
            'import/order': [
                'warn',
                {
                    groups: [ 'builtin', 'external', 'internal', 'parent', 'sibling', 'index', 'object', 'type' ],
                    pathGroups: [
                        { pattern: 'react', group: 'external', position: 'before' },
                        { pattern: 'next', group: 'external', position: 'before' },
                        { pattern: 'next/**', group: 'external', position: 'before' },
                        { pattern: '**/*.module.scss', group: 'type', position: 'after' },
                        { pattern: '**/*.scss', group: 'type', position: 'after' },
                        { pattern: '**/*.css', group: 'type', position: 'after' }
                    ],
                    pathGroupsExcludedImportTypes: [ 'react' ],
                    'newlines-between': 'never',
                    alphabetize: { order: 'asc', caseInsensitive: true }
                }
            ],
            'react-hooks/exhaustive-deps': 'warn',
            'react/display-name': 'off',
            quotes: [ 'error', 'single' ],
            semi: [ 'error', 'never' ],
            'brace-style': [ 'error', '1tbs' ],
            'object-curly-spacing': [ 'error', 'always' ],
            'array-bracket-spacing': [ 'error', 'always' ],
            'comma-dangle': [
                'error',
                {
                    arrays: 'never',
                    objects: 'never',
                    imports: 'never',
                    exports: 'never',
                    functions: 'never'
                }
            ],
            '@typescript-eslint/consistent-type-imports': [
                'error',
                {
                    prefer: 'type-imports',
                    disallowTypeAnnotations: true,
                    fixStyle: 'inline-type-imports'
                }
            ],
            '@typescript-eslint/no-explicit-any': 'warn',
            '@typescript-eslint/no-unused-vars': 'warn',
            '@typescript-eslint/ban-ts-comment': 'warn'
        }
    }
])
