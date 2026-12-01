import type { ComponentProps, ReactNode } from "react";
import type { MDXComponents } from "mdx/types";
import { Button } from "@/components/ui/button";
import { ComponentPreview } from "./component-preview";

function getNodeText(node: ReactNode): string {
    if (typeof node === "string" || typeof node === "number") {
        return String(node);
    }

    if (Array.isArray(node)) {
        return node.map(getNodeText).join("");
    }

    if (node && typeof node === "object" && "props" in node) {
        return getNodeText(
            (node as { props: { children?: ReactNode } }).props.children,
        );
    }

    return "";
}

function getHeadingId(children: ReactNode) {
    return (
        getNodeText(children)
            .trim()
            .replace(/\s+/g, "-")
            .replace(/['?]/g, "")
            .toLowerCase() || undefined
    );
}

function HeadingAnchor({ id, children }: { id?: string; children: ReactNode }) {
    if (!id) return <>{children}</>;

    return (
        <a className="group no-underline" href={`#${id}`}>
            <span className="hover:after: underline-offset-4 group-hover:underline">
                {children}
            </span>
            <span
                aria-hidden
                className="ml-2 text-muted-foreground opacity-0 group-hover:opacity-100"
            >
                #
            </span>
        </a>
    );
}

type HeadingTag = "h1" | "h2" | "h3" | "h4" | "h5" | "h6";

function Heading({
    as: Tag,
    children,
    id,
    ...props
}: ComponentProps<"h2"> & { as: HeadingTag }) {
    const headingId = id ?? getHeadingId(children);

    return (
        <Tag id={headingId} {...props}>
            <HeadingAnchor id={headingId}>{children}</HeadingAnchor>
        </Tag>
    );
}

const h = (as: HeadingTag) => (props: ComponentProps<"h2">) => (
    <Heading as={as} {...props} />
);

const mdxComponents: MDXComponents = {
    h1: h("h1"),
    h2: h("h2"),
    h3: h("h3"),
    h4: h("h4"),
    h5: h("h5"),
    h6: h("h6"),
    ComponentPreview,
    Button: (props) => <Button className="not-typeset" {...props} />,
};

export { mdxComponents };
