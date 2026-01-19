import js from "@eslint/js";
import globals from "globals";
import tseslint from "typescript-eslint";
import pluginReact from "eslint-plugin-react";
import { defineConfig } from "eslint/config";
import eslintConfigPrettier from "eslint-config-prettier/flat";

export default defineConfig([
  {
    files: ["**/*.{js,mjs,cjs,ts,mts,cts,jsx,tsx}"],
    plugins: { js, pluginReact },
    extends: ["js/recommended", "pluginReact/recommended", "pluginReact/jsx-runtime"],
    languageOptions: { globals: globals.browser },
  },
  tseslint.configs.recommended,
  eslintConfigPrettier,
  {
    ignores: [
      ".next",
      ".cache",
      "package-lock.json",
      "public",
      "node_modules",
      "next-env.d.ts",
      "next.config.ts",
    ],
  },
]);