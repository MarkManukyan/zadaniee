import js from '@eslint/js';
import globals from 'globals';
import jest from 'eslint-plugin-jest';

export default [
    {
        files: ['**/*.{js,mjs}'],
        ignoredFiles: ['dist/**'],
        languageOptions: {
            ecmaVersion: 'latest',
            sourceType: 'module',
            globals: {
                ...globals.node,
                ...jest.globals
            }
        },
        plugins: {
            jest: jest
        },
        rules: {
            ...js.configs.recommended.rules,
            ...jest.configs.recommended.rules
        }
    }
];
