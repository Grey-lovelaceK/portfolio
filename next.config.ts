import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  /* config options here */
  // Apagado: la home lee métricas en vivo de las APIs de los proyectos con
  // revalidate, y cacheComponents cambia esa semántica.
  cacheComponents: false,
  turbopack: {
    rules: {
      "*.css": {
        loaders: ["@tailwindcss/turbopack"],
        as: "*.css",
      },
    },
  },
};

export default nextConfig;
