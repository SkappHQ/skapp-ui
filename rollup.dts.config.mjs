import { rmSync } from "node:fs";
import { dts } from "rollup-plugin-dts";

// Bundles the per-file declarations from tsc into a single dist/index.d.ts, so
// consumers on moduleResolution node16/nodenext don't hit extensionless relative imports
export default {
  input: "dist/types/index.d.ts",
  output: { file: "dist/index.d.ts", format: "es" },
  // CSS side-effect imports carry no types; the stylesheet ships as dist/tailwind.css
  external: (id) => id.endsWith(".css"),
  plugins: [
    dts(),
    {
      name: "remove-intermediate-types",
      writeBundle() {
        rmSync("dist/types", { recursive: true, force: true });
      },
    },
  ],
};
