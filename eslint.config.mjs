import js from '@eslint/js';
import { defineConfig } from 'eslint/config';
import tseslint from 'typescript-eslint';

export default defineConfig({
  files: ['pages/**/*.ts', 'tests/**/*.ts', 'playwright.config.ts'],
  extends: [js.configs.recommended, tseslint.configs.recommended],
});
