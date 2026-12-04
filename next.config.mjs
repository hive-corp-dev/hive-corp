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
  // アプリ「はじめて帳」の LP。別の Vercel プロジェクト(hajimetecho)を
  // /apps/hajimetecho の下にそのまま見せる。LP 側はこの場所に置かれる前提で
  // ビルドしてあり、リンクやファイルの道はすべて /apps/hajimetecho から始まる。
  async rewrites() {
    return [
      {
        source: "/apps/hajimetecho",
        destination: "https://hajimetecho.vercel.app/",
      },
      {
        source: "/apps/hajimetecho/:path*",
        destination: "https://hajimetecho.vercel.app/:path*",
      },
    ];
  },
};

export default withContentCollections(nextConfig);
