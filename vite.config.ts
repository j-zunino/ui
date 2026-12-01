import mdx from "@mdx-js/rollup";
import tailwindcss from "@tailwindcss/vite";
import { tanstackRouter } from "@tanstack/router-plugin/vite";
import react from "@vitejs/plugin-react";
import rehypePrettyCode from "rehype-pretty-code";
import remarkFrontmatter from "remark-frontmatter";
import remarkMdxFrontmatter from "remark-mdx-frontmatter";
import { defineConfig } from "vite";

const config = defineConfig({
    resolve: { tsconfigPaths: true },
    plugins: [
        tanstackRouter({ target: "react", autoCodeSplitting: true }),
        {
            ...mdx({
                providerImportSource: "@mdx-js/react",
                remarkPlugins: [remarkFrontmatter, remarkMdxFrontmatter],
                rehypePlugins: [
                    [
                        rehypePrettyCode,
                        {
                            theme: {
                                dark: "github-dark-default",
                                light: "github-light-default",
                            },
                            keepBackground: false,
                        },
                    ],
                ],
            }),
            enforce: "pre",
        },
        tailwindcss(),
        react({ include: /\.(jsx|js|mdx|md|tsx|ts)$/ }),
    ],
});

export default config;
