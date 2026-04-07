import { defineConfig, globalIgnores } from "eslint/config";
import vitest from "@vitest/eslint-plugin";
import eslintConfigPrettier from "eslint-config-prettier/flat";
import nextVitals from "eslint-config-next/core-web-vitals";
import nextTs from "eslint-config-next/typescript";

const eslintConfig = defineConfig([
  ...nextVitals,
  ...nextTs,
  // Override default ignores of eslint-config-next.
  globalIgnores([
    // Default ignores of eslint-config-next:
    ".next/**",
    "out/**",
    "build/**",
    "next-env.d.ts",
  ]),
  {
    name: "project/no-console",
    files: ["**/*.{js,jsx,mjs,ts,tsx,mts,cts}"],
    ignores: [
      "eslint.config.mjs",
      "prettier.config.mjs",
      "postcss.config.mjs",
      "next.config.ts",
      "scripts/**",
    ],
    rules: {
      "no-console": ["error", { allow: ["error"] }],
    },
  },
  {
    name: "vitest",
    files: ["**/*.{test,spec}.{ts,tsx}"],
    ...vitest.configs.recommended,
    languageOptions: {
      ...vitest.configs.env.languageOptions,
    },
  },
  // Must be last: disables ESLint rules that conflict with Prettier.
  eslintConfigPrettier,
]);

export default eslintConfig;
