// @ts-check

import pluginJs from "@eslint/js";
import tseslint from "typescript-eslint";
import pluginReact from "eslint-plugin-react";

export default [
  {
    files: ["**/*.{js,mjs,cjs,ts,jsx,tsx}"],
    languageOptions: {
      parser: tseslint.parser,
      parserOptions: {
        ecmaFeatures: {
          jsx: true,
        },
        ecmaVersion: 2020,
        sourceType: "module",
      },
      globals: {
        browser: true,
        es2020: true,
        node: true,
      },
    },
    plugins: {
      react: pluginReact,
      "@typescript-eslint": tseslint.plugin,
    },
    rules: {
      ...pluginJs.configs.recommended.rules,
      ...tseslint.configs.recommended.rules,
      ...pluginReact.configs.recommended.rules,
      "react/react-in-jsx-scope": "off",
      "react/prop-types": "off",
      "@typescript-eslint/no-unused-vars": "error",
      "@typescript-eslint/no-explicit-any": "warn",
      "no-console": "warn",
      "no-debugger": "error",
    },
    settings: {
      react: {
        version: "detect",
      },
    },
  },
  {
    ignores: [
      "node_modules/",
      ".pnpm-store/",
      "dist/",
      "build/",
      "out/",
      ".next/",
      ".nuxt/",
      "logs/",
      "*.log",
      "pids/",
      "*.pid",
      "*.seed",
      "coverage/",
      "*.lcov",
      ".vscode/",
      ".idea/",
      "*.swp",
      "*.swo",
      ".DS_Store",
      "Thumbs.db",
      ".env*",
      "!.env.example",
      "tmp/",
      "temp/",
      "*.db",
      "*.sqlite",
      "docs/.vitepress/dist/",
      "pnpm-lock.yaml"
    ]
  }
];