import type { LinkProps } from "@tanstack/react-router";

const CONFIG = {
    link: {
        host: "https://ui.jzunino.com.ar/",
        github: "https://github.com/j-zunino/ui",
    },
    nav: {
        home: {
            label: "home",
            href: "/",
        },
        components: {
            label: "components",
            href: "/components",
        },
    } satisfies Record<string, { label: string; href: LinkProps["to"] }>,
};

export { CONFIG };
