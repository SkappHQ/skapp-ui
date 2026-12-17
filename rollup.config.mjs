import { readFileSync } from "node:fs";
import resolve from "@rollup/plugin-node-resolve";
import typescript from "@rollup/plugin-typescript";
import postcss from "rollup-plugin-postcss";
import tailwindcssPostcss from "@tailwindcss/postcss";
import autoprefixer from "autoprefixer";

const pkg = JSON.parse(readFileSync("./package.json", "utf8"));

// Peer dependencies (and their subpaths) are provided by the consumer, never bundled
const externalPackages = [
  ...Object.keys(pkg.peerDependencies ?? {}),
  ...Object.keys(pkg.dependencies ?? {}),
];
// CSS subpaths stay internal so the postcss plugin handles them instead of leaving a bare CSS import
const isExternal = (id) =>
  !id.endsWith(".css") &&
  externalPackages.some((name) => id === name || id.startsWith(`${name}/`));

const sharedOutput = {
  dir: "dist",
  sourcemap: true,
  // The TS plugin resolves sources relative to its outDir; point them back at src/
  sourcemapPathTransform: (relativePath) =>
    relativePath.replace(/\\/g, "/").replace(/^(\.\.\/)+src\//, "../../src/"),
};

export default [
  // CSS Bundle
  {
    input: "src/index.css",
    output: {
      file: "dist/tailwind.css",
      format: "es",
    },
    plugins: [
      postcss({
        extract: true,
        minimize: false,
        plugins: [
          tailwindcssPostcss({ optimize: { minify: true } }),
          autoprefixer(),
        ],
      }),
    ],
  },
  // ESM and CommonJS output (CommonJS for require() consumers such as Jest)
  {
    input: "src/index.ts",
    external: isExternal,
    output: [
      { ...sharedOutput, format: "esm", entryFileNames: "esm/index.esm.js" },
      {
        ...sharedOutput,
        format: "cjs",
        entryFileNames: "cjs/index.cjs",
        exports: "named",
        interop: "auto",
      },
    ],
    plugins: [
      resolve({
        preferBuiltins: false,
        browser: true,
      }),
      typescript({
        tsconfig: "./tsconfig.json",
        jsx: "react",
        exclude: [
          "**/*.stories.tsx",
          "**/*.test.ts",
          "**/*.test.tsx",
          "**/examples/**",
          "src/assets/stories/**",
        ],
        declaration: false,
        sourceMap: true,
        inlineSources: true,
        rootDir: "src",
        outDir: "dist",
      }),
      postcss({
        inject: false,
        extract: false,
      }),
    ],
  },
];
