import cloudflare from "@astrojs/cloudflare";
import { rehypeHeadingIds } from "@astrojs/markdown-remark";
import mdx from "@astrojs/mdx";
import react from "@astrojs/react";
import sitemap from "@astrojs/sitemap";
import tailwindcss from "@tailwindcss/vite";
import { defineConfig, fontProviders } from "astro/config";
import expressiveCode from "astro-expressive-code";
import autoprefixer from "autoprefixer";
import cssnano from "cssnano";
import rehypeAutolinkHeadings from "rehype-autolink-headings";
import imgAttr from "remark-imgattr";
import { autolinkConfig } from "./plugins/rehype-autolink-config";

export default defineConfig({
  site: "https://arjunaditya.xyz",
  prefetch: true,
  integrations: [
    react(),
    expressiveCode({
      styleOverrides: {
        codeFontFamily:
          "'MonoLisa', ui-monospace, SFMono-Regular, Menlo, Monaco, Consolas, 'Liberation Mono', 'Courier New', monospace",
      },
    }),
    mdx(),
    sitemap(),
  ],
  trailingSlash: "never",
  adapter: cloudflare(),
  markdown: {
    rehypePlugins: [rehypeHeadingIds, [rehypeAutolinkHeadings, autolinkConfig]],
    remarkPlugins: [imgAttr],
  },
  vite: {
    optimizeDeps: {
      exclude: ["fsevents"],
    },

    css: {
      postcss: {
        plugins: [autoprefixer, cssnano],
      },
    },

    plugins: [tailwindcss()],
  },
  devToolbar: {
    enabled: false,
  },
  experimental: {
    fonts: [
      {
        provider: fontProviders.fontsource(),
        name: "Inter",
        cssVariable: "--font-sans",
        fallbacks: ["sans-serif"],
        weights: ["100 900"],
        styles: ["normal"],
      },
      {
        provider: "local",
        name: "Bricolage Grotesque",
        cssVariable: "--font-display",
        fallbacks: ["sans-serif"],
        variants: [
          {
            src: ["./src/fonts/Bricolage.woff2"],
            weight: "200 800",
            style: "normal",
          },
        ],
      },
      {
        provider: "local",
        name: "MonoLisa",
        cssVariable: "--font-mono",
        fallbacks: ["monospace"],
        variants: [
          {
            src: ["./src/fonts/MonoLisaVariableNormal.woff2"],
          },
        ],
      },
    ],
  },
  redirects: {
    "/garden": "/",
    "/projects": "/",
    "/projects/genderswap": "/posts/genderswap",
    "/projects/boundaries-map": "/posts/boundaries-map",
    "/projects/commonplace": "/posts/commonplace",
  },
});
