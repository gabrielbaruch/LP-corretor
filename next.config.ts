import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  /* Gera um site 100% estático na pasta out/, que roda em hospedagem gratuita */
  output: "export",
  images: { unoptimized: true },
  /* No GitHub Pages o site fica em /LP-corretor; com domínio próprio, deixe vazio */
  basePath: process.env.NEXT_PUBLIC_BASE_PATH || "",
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
