// vite.config.ts
import { vitePlugin as remix } from "file:///D:/PROGRAM/web/monorepo/express-monorepo/node_modules/.pnpm/@remix-run+dev@2.16.0_@remix-run+react@2.16.0_typescript@5.8.2_vite@5.4.14/node_modules/@remix-run/dev/dist/index.js";
import { installGlobals } from "file:///D:/PROGRAM/web/monorepo/express-monorepo/node_modules/.pnpm/@remix-run+node@2.16.0_typescript@5.8.2/node_modules/@remix-run/node/dist/index.js";
import { defineConfig } from "file:///D:/PROGRAM/web/monorepo/express-monorepo/node_modules/.pnpm/vite@5.4.14/node_modules/vite/dist/node/index.js";
import { vercelPreset } from "file:///D:/PROGRAM/web/monorepo/express-monorepo/node_modules/.pnpm/@vercel+remix@2.16.6_@remix-run+dev@2.16.0_@remix-run+node@2.16.0_@remix-run+server-runtime@2_eq7hrb7botxgfazylak6vat2xi/node_modules/@vercel/remix/vite.js";
import tsconfigPaths from "file:///D:/PROGRAM/web/monorepo/express-monorepo/node_modules/.pnpm/vite-tsconfig-paths@4.2.1_typescript@5.8.2_vite@5.4.14/node_modules/vite-tsconfig-paths/dist/index.mjs";
installGlobals();
var vite_config_default = defineConfig({
  plugins: [remix({ presets: [vercelPreset()] }), tsconfigPaths()]
});
export {
  vite_config_default as default
};
//# sourceMappingURL=data:application/json;base64,ewogICJ2ZXJzaW9uIjogMywKICAic291cmNlcyI6IFsidml0ZS5jb25maWcudHMiXSwKICAic291cmNlc0NvbnRlbnQiOiBbImNvbnN0IF9fdml0ZV9pbmplY3RlZF9vcmlnaW5hbF9kaXJuYW1lID0gXCJEOlxcXFxQUk9HUkFNXFxcXHdlYlxcXFxtb25vcmVwb1xcXFxleHByZXNzLW1vbm9yZXBvXFxcXGFwcHNcXFxcYmxvZ1wiO2NvbnN0IF9fdml0ZV9pbmplY3RlZF9vcmlnaW5hbF9maWxlbmFtZSA9IFwiRDpcXFxcUFJPR1JBTVxcXFx3ZWJcXFxcbW9ub3JlcG9cXFxcZXhwcmVzcy1tb25vcmVwb1xcXFxhcHBzXFxcXGJsb2dcXFxcdml0ZS5jb25maWcudHNcIjtjb25zdCBfX3ZpdGVfaW5qZWN0ZWRfb3JpZ2luYWxfaW1wb3J0X21ldGFfdXJsID0gXCJmaWxlOi8vL0Q6L1BST0dSQU0vd2ViL21vbm9yZXBvL2V4cHJlc3MtbW9ub3JlcG8vYXBwcy9ibG9nL3ZpdGUuY29uZmlnLnRzXCI7aW1wb3J0IHsgdml0ZVBsdWdpbiBhcyByZW1peCB9IGZyb20gXCJAcmVtaXgtcnVuL2RldlwiO1xuaW1wb3J0IHsgaW5zdGFsbEdsb2JhbHMgfSBmcm9tIFwiQHJlbWl4LXJ1bi9ub2RlXCI7XG5pbXBvcnQgeyBkZWZpbmVDb25maWcgfSBmcm9tIFwidml0ZVwiO1xuaW1wb3J0IHsgdmVyY2VsUHJlc2V0IH0gZnJvbSBcIkB2ZXJjZWwvcmVtaXgvdml0ZVwiO1xuaW1wb3J0IHRzY29uZmlnUGF0aHMgZnJvbSBcInZpdGUtdHNjb25maWctcGF0aHNcIjtcblxuaW5zdGFsbEdsb2JhbHMoKTtcblxuZXhwb3J0IGRlZmF1bHQgZGVmaW5lQ29uZmlnKHtcbiAgcGx1Z2luczogW3JlbWl4KHsgcHJlc2V0czogW3ZlcmNlbFByZXNldCgpXSB9KSwgdHNjb25maWdQYXRocygpXSxcbn0pO1xuIl0sCiAgIm1hcHBpbmdzIjogIjtBQUFzVixTQUFTLGNBQWMsYUFBYTtBQUMxWCxTQUFTLHNCQUFzQjtBQUMvQixTQUFTLG9CQUFvQjtBQUM3QixTQUFTLG9CQUFvQjtBQUM3QixPQUFPLG1CQUFtQjtBQUUxQixlQUFlO0FBRWYsSUFBTyxzQkFBUSxhQUFhO0FBQUEsRUFDMUIsU0FBUyxDQUFDLE1BQU0sRUFBRSxTQUFTLENBQUMsYUFBYSxDQUFDLEVBQUUsQ0FBQyxHQUFHLGNBQWMsQ0FBQztBQUNqRSxDQUFDOyIsCiAgIm5hbWVzIjogW10KfQo=
