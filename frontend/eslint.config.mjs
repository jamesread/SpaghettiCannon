import js from '@eslint/js'
import ts from 'typescript-eslint'
import globals from 'globals'

export default [
  js.configs.recommended,
  ...ts.configs.recommended,
  {
    languageOptions: {
      globals: {
        ...globals.browser,
      },
    },
  },
  {
    files: ['vite.config.js'],
    languageOptions: {
      globals: {
        ...globals.node,
      },
    },
  },
  {
    ignores: [
      "lib/*",
      "ts/proto/*",
      "dist/*"
    ],
  }
];
