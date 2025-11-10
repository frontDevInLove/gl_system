/* eslint-env node */

import { fileURLToPath } from 'node:url';
import js from '@eslint/js';
import globals from 'globals';
import reactHooks from 'eslint-plugin-react-hooks';
import reactRefresh from 'eslint-plugin-react-refresh';
import prettierPlugin from 'eslint-plugin-prettier';
import tseslint from 'typescript-eslint';
import { defineConfig, globalIgnores } from 'eslint/config';

const tsconfigRootDir = fileURLToPath(new URL('.', import.meta.url));

const typeAwareConfigs = tseslint.configs.recommendedTypeChecked.map((config) => ({
    ...config,
    files: ['**/*.{ts,tsx}'],
    languageOptions: {
        ...config.languageOptions,
        globals: {
            ...globals.browser,
        },
        parserOptions: {
            ...config.languageOptions?.parserOptions,
            projectService: true,
            project: ['./tsconfig.app.json'],
            tsconfigRootDir,
        },
    },
}));

export default defineConfig([
    globalIgnores(['dist', 'coverage', 'node_modules', 'eslint.config.js', 'prettier.config.cjs']),
    js.configs.recommended,
    ...typeAwareConfigs,
    {
        files: ['**/*.{ts,tsx}'],
        plugins: {
            'react-hooks': reactHooks,
            'react-refresh': reactRefresh,
            prettier: prettierPlugin,
        },
        languageOptions: {
            globals: {
                ...globals.browser,
            },
        },
        rules: {
            ...reactHooks.configs['recommended-latest'].rules,
            ...reactRefresh.configs.vite.rules,
            'prettier/prettier': ['error', { parser: 'typescript' }],
            'no-console': ['warn', { allow: ['warn', 'error'] }],
        },
    },
    {
        files: ['**/*.{test,spec}.{ts,tsx}'],
        languageOptions: {
            globals: {
                ...globals.browser,
                ...globals.vitest,
            },
        },
    },
]);
