import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  /* config options here */
  cacheComponents: true,
  partialPrefetching: true,
  /*turbopack: {
    rules: {
      "*.css": {
        loaders: ["@tailwindcss/turbopack"],
        as: "*.css",
      },
    },
  }, Это правило мешало Next.js правильно обрабатывать CSS Modules,
  поэтому мы временно отключили его.
  */
};

export default nextConfig;
