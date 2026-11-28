import type { LinkProps } from "@tanstack/react-router";

const CONFIG = {
    link: {
        host: "",
        github: "",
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
