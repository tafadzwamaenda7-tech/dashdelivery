import tailwindcss from "@tailwindcss/vite";
import { devtools } from "@tanstack/devtools-vite";
import { tanstackStart } from "@tanstack/react-start/plugin/vite";
import viteReact from "@vitejs/plugin-react";
import { nitro } from "nitro/vite";
import tsConfigPaths from "vite-tsconfig-paths";
import { loadEnv, mergeConfig, type ConfigEnv, type UserConfig } from "vite";

const DEVTOOLS_OPTIONS = {
  logging: false,
  eventBusConfig: { enabled: false },
  enhancedLogs: { enabled: false },
  consolePiping: { enabled: false },
  removeDevtoolsOnBuild: false,
  injectSource: { enabled: true },
};

const BASE_CONFIG: UserConfig = {
  css: { transformer: "lightningcss" },
  resolve: {
    alias: { "@": `${process.cwd()}/src` },
    dedupe: [
      "react",
      "react-dom",
      "react/jsx-runtime",
      "react/jsx-dev-runtime",
      "@tanstack/react-query",
      "@tanstack/query-core",
    ],
  },
  optimizeDeps: {
    include: [
      "react",
      "react-dom",
      "react-dom/client",
      "react/jsx-runtime",
      "react/jsx-dev-runtime",
    ],
    ignoreOutdatedRequests: true,
  },
  server: {
    host: "::",
    port: 8080,
    watch: {
      awaitWriteFinish: {
        stabilityThreshold: 1000,
        pollInterval: 100,
      },
    },
  },
};

export default async function viteConfig({ command, mode }: ConfigEnv): Promise<UserConfig> {
  const isDevBuild = command === "build" && mode === "development";

  const plugins = [
    ...(mode === "development" ? [devtools(DEVTOOLS_OPTIONS)] : []),
    tailwindcss(),
    tsConfigPaths({ projects: ["./tsconfig.json"] }),
    tanstackStart({
      // Redirect TanStack Start's bundled server entry to src/server.ts (our SSR error wrapper).
      server: { entry: "server" },
      importProtection: {
        // Server-function handlers are tree-shaken from the browser bundle. Keep violations visible
        // during development while allowing static server-function imports used by the RPC layer.
        behavior: "mock",
      },
    }),
    // nitro only participates in production builds; cloudflare-module is the fallback
    // target, so NITRO_PRESET still wins when a self-deploy sets one.
    ...(command === "build" ? [nitro({ defaultPreset: "cloudflare-module" })] : []),
    viteReact(),
  ];

  const envDefine: Record<string, string> = {};
  for (const [key, value] of Object.entries(loadEnv(mode, process.cwd(), "VITE_"))) {
    envDefine[`import.meta.env.${key}`] = JSON.stringify(value);
  }

  return mergeConfig(
    {
      define: envDefine,
      ...(isDevBuild
        ? {
            environments: {
              client: { define: { "process.env.NODE_ENV": JSON.stringify("development") } },
            },
            esbuild: { keepNames: true },
          }
        : {}),
      plugins,
    },
    BASE_CONFIG,
  );
}
