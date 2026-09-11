import { defineCollection, defineConfig } from "@content-collections/core";
import { compileMDX } from "@content-collections/mdx";
import { z } from "zod";
import rehypeSlug from "rehype-slug";
import rehypePrettyCode from "rehype-pretty-code";

const rehypePrettyCodeOptions = {
  theme: "slack-dark",
  keepBackground: false,
};

// 文字列またはDateオブジェクトをDateに変換
const dateSchema = z.preprocess((arg) => {
  if (typeof arg === "string" || arg instanceof Date) {
    return new Date(arg);
  }
  return arg;
}, z.date());

const BlogPost = defineCollection({
  name: "BlogPost",
  directory: "app/_content/blog",
  include: "*.mdx",
  schema: z.object({
    content: z.string(),
    title: z.string(),
    description: z.string(),
    thumbnail: z.preprocess((val) => {
      const defaultThumbnail = "/images/no-image.png"; // デフォルト画像のパス
      if (val === undefined || val === null || val === "") {
        return defaultThumbnail;
      }
      return val;
    }, z.string()),
    category: z.enum(["website", "tech-topics"]),
    tags: z.array(
      z.enum([
        "useful-info",
        "crowdsourcing",
        "crowdworks",
        "coconala",
        "subscription",
        "marketing",
        "analytics-tool",
        "cms",
        "css",
        "google-analytics",
        "jamstack",
        "microsoft-clarity",
        "nextjs",
        "seo",
        "wordpress",
      ])
    ),
    publishedAt: dateSchema,
    author: z.enum(["tatsuya", "roku", "takumi"]),
    modifiedAt: dateSchema.optional(),
  }),
  transform: async (document, context) => {
    const mdx = await compileMDX(context, document, {
      rehypePlugins: [rehypeSlug, [rehypePrettyCode, rehypePrettyCodeOptions]],
    });

    return {
      ...document,
      mdx,
    };
  },
});

export default defineConfig({
  content: [BlogPost],
});
