import { defineConfig, type Plugin } from "vite";
import react from "@vitejs/plugin-react";
import path from "path";
import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import runtimeErrorOverlay from "@replit/vite-plugin-runtime-error-modal";
import { servicePages } from "./client/src/data/servicePages";
import { legalPageRoutes } from "./client/src/data/legalPageMeta";

const SITE_URL = "https://orionaerialmedia.com";

interface StaticRoute {
  path: string;
  title: string;
  description: string;
}

function escapeHtml(value: string) {
  return value
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#39;");
}

function replaceMetaTag(
  html: string,
  attribute: "name" | "property",
  key: string,
  content: string,
) {
  const pattern = new RegExp(
    `(<meta\\s+${attribute}=["']${key}["']\\s+content=["'])[^"']*(["']\\s*\\/?>)`,
    "i",
  );
  if (!pattern.test(html)) {
    throw new Error(`Missing ${attribute}=${key} meta tag in built index.html`);
  }
  return html.replace(pattern, (_match, prefix: string, suffix: string) => {
    return `${prefix}${escapeHtml(content)}${suffix}`;
  });
}

function routeHtml(template: string, route: StaticRoute) {
  const canonicalPath = `${route.path.replace(/\/+$/, "")}/`;
  const canonicalUrl = `${SITE_URL}${canonicalPath}`;
  let html = template.replace(
    /<title>[\s\S]*?<\/title>/i,
    `<title>${escapeHtml(route.title)}</title>`,
  );

  html = replaceMetaTag(html, "name", "title", route.title);
  html = replaceMetaTag(html, "name", "description", route.description);
  html = replaceMetaTag(html, "property", "og:title", route.title);
  html = replaceMetaTag(html, "property", "og:description", route.description);
  html = replaceMetaTag(html, "property", "og:url", canonicalUrl);
  html = replaceMetaTag(html, "name", "twitter:title", route.title);
  html = replaceMetaTag(html, "name", "twitter:description", route.description);
  html = replaceMetaTag(html, "name", "twitter:url", canonicalUrl);

  const canonicalPattern = /<link rel="canonical" href="[^"]*"\s*\/?>/i;
  if (!canonicalPattern.test(html)) {
    throw new Error("Missing canonical link in built index.html");
  }
  return html.replace(
    canonicalPattern,
    `<link rel="canonical" href="${canonicalUrl}" />`,
  );
}

/**
 * GitHub Pages returns 404.html with an HTTP 404 for unknown SPA paths.
 * Emit a real index.html for every public route so sitemap URLs resolve as
 * 200 responses, and give crawlers/social scrapers route-specific metadata.
 */
function staticRoutePages(): Plugin {
  return {
    name: "orion-static-route-pages",
    apply: "build",
    closeBundle() {
      const outDir = path.resolve(import.meta.dirname, "dist/public");
      const template = readFileSync(path.join(outDir, "index.html"), "utf8");
      const routes: StaticRoute[] = [
        ...servicePages.map((page) => ({
          path: `/${page.slug}`,
          title: page.seoTitle,
          description: page.seoDescription,
        })),
        ...legalPageRoutes.map((page) => ({
          path: page.path,
          title: `${page.title} | Orion Aerial Media`,
          description: page.description,
        })),
      ];

      for (const route of routes) {
        const directory = path.join(outDir, route.path);
        mkdirSync(directory, { recursive: true });
        writeFileSync(
          path.join(directory, "index.html"),
          routeHtml(template, route),
        );
      }

      writeFileSync(path.join(outDir, "404.html"), template);
      console.log(
        `[static-routes] Wrote ${routes.length} route entry pages and 404.html`,
      );
    },
  };
}

export default defineConfig({
  base: "/",
  plugins: [
    react(),
    runtimeErrorOverlay(),
    staticRoutePages(),
    ...(process.env.NODE_ENV !== "production" &&
    process.env.REPL_ID !== undefined
      ? [
          await import("@replit/vite-plugin-cartographer").then((m) =>
            m.cartographer(),
          ),
        ]
      : []),
  ],
  resolve: {
    alias: {
      "@": path.resolve(import.meta.dirname, "client", "src"),
      "@shared": path.resolve(import.meta.dirname, "shared"),
      "@assets": path.resolve(import.meta.dirname, "attached_assets"),
    },
  },
  root: path.resolve(import.meta.dirname, "client"),
  build: {
    outDir: path.resolve(import.meta.dirname, "dist/public"),
    emptyOutDir: true,
  },
  server: {
    fs: {
      strict: true,
      deny: ["**/.*"],
    },
  },
});
