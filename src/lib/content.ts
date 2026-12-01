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

const pages: Record<string, () => Promise<MdxModule>> = {};
const meta: Record<string, Frontmatter> = {};

for (const [path, load] of Object.entries(loaders)) pages[slugOf(path)] = load;
for (const [path, frontmatter] of Object.entries(frontmatters)) {
    meta[slugOf(path)] = frontmatter;
}

const componentPages = Object.entries(meta)
    .map(([slug, frontmatter]) => ({ slug, ...frontmatter }))
    .sort((a, b) => a.title.localeCompare(b.title));

function loadComponentPage(slug: string) {
    const load = pages[slug];
    const frontmatter = meta[slug];

    if (!load || !frontmatter) return undefined;

    return { load, frontmatter };
}

export { componentPages, loadComponentPage };
