import path from "node:path";
import { fileURLToPath } from "node:url";
import { withContentCollections } from "@content-collections/next";

const projectRoot = path.dirname(fileURLToPath(import.meta.url));

/** @type {import('next').NextConfig} */

const nextConfig = {
  turbopack: {
    root: projectRoot,
  },
  async redirects() {
    return [
      {
        source: "/blog/nextjs-14-app-router-google-analytics",
        destination: "https://webtech-media.jp/article/nextjs-14-app-router-google-analytics",
        permanent: true,
      },
      {
        source: "/blog/nextjs-14-app-router-microsoft-clarity",
        destination: "https://webtech-media.jp/article/nextjs-14-app-router-microsoft-clarity",
        permanent: true,
      },
      {
        source: "/blog/css-has-pseudo-class",
        destination: "https://webtech-media.jp/article/css-has-pseudo-class",
        permanent: true,
      },
      {
        source: "/blog/css-not-pseudo-class",
        destination: "https://webtech-media.jp/article/css-not-pseudo-class",
        permanent: true,
      },
    ];
  },
};

export default withContentCollections(nextConfig);
