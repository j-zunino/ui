import type { ComponentType } from "react";

type MdxModule = { default: ComponentType };
type Frontmatter = { title: string; description?: string };

const loaders = import.meta.glob<MdxModule>("/src/content/components/*/*.mdx");
const frontmatters = import.meta.glob<Frontmatter>(
    "/src/content/components/*/*.mdx",
    { import: "frontmatter", eager: true },
);

const BASE = "/src/content/components/";

function slugOf(path: string) {
    return path.slice(BASE.length).split("/")[0] ?? "";
}

const pages: Record<string, () => Promise<MdxModule>> = Object.fromEntries(
    Object.entries(loaders).map(([path, load]) => [slugOf(path), load]),
);

const componentPages = Object.entries(frontmatters)
    .map(([path, frontmatter]) => ({ slug: slugOf(path), ...frontmatter }))
    .sort((a, b) => a.title.localeCompare(b.title));

function loadComponentPage(slug: string) {
    return pages[slug];
}

export { componentPages, loadComponentPage };
