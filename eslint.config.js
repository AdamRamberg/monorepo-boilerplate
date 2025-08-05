import js from '@eslint/js';
import tseslint from 'typescript-eslint';
import { globalIgnores } from 'eslint/config';
import eslintPluginPrettierRecommended from 'eslint-plugin-prettier/recommended';

export default tseslint
  .config([
    globalIgnores(['dist']),
    {
      files: ['**/*.{ts,tsx,js,jsx}'],
      extends: [js.configs.recommended, tseslint.configs.recommended],
      languageOptions: {
        ecmaVersion: 2020,
      },
    },
  ])
  .concat([eslintPluginPrettierRecommended]);
