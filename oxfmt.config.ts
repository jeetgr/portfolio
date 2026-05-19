import { defineConfig } from "oxfmt";

export default defineConfig({
  printWidth: 80,
  tabWidth: 2,
  useTabs: false,
  semi: true,
  singleQuote: false,
  bracketSpacing: true,
  sortImports: true,
  sortPackageJson: true,
  sortTailwindcss: {
    functions: ["cn", "cva"],
  },
  ignorePatterns: [
    "node_modules",
    ".output",
    "dist",
    "**/db/migrations/**",
    "./src/routeTree.gen.ts",
  ],
});
