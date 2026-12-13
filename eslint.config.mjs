import eslint from '@eslint/js';
import globals from "globals";
import { defineConfig, globalIgnores } from 'eslint/config';
import tseslint from 'typescript-eslint';
import stylistic from '@stylistic/eslint-plugin'

export default defineConfig([
  globalIgnores(["**/web-ext-types.d.ts"]),
  eslint.configs.recommended,
  tseslint.configs.recommendedTypeChecked,
  tseslint.configs.stylisticTypeChecked,
  {
    languageOptions: {
      parserOptions: {
        projectService: true,
      }
    }
  },
  {
    languageOptions: {
      globals: {
        ...globals.browser,
        ...globals.webextensions,
      },

      ecmaVersion: 5,
      sourceType: "script",
    },
  },
  {
    plugins: {
      '@stylistic': stylistic
    },
    rules: {
      "@stylistic/indent": ["error", 2],
      "@stylistic/linebreak-style": ["error", "unix"],

      "@stylistic/quotes": ["error", "double", {
        avoidEscape: true,
      }],

      "@stylistic/semi": "error",
      "sort-keys": "off",
    },
  }
]);
