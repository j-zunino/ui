import { HeadingAnchor } from "@/components/mdx/mdx-components";
import { componentPages } from "@/lib/content";
import { Link, createFileRoute } from "@tanstack/react-router";

export const Route = createFileRoute("/components/")({
    component: RouteComponent,
});

function RouteComponent() {
    return (
        <main className="mx-auto w-full max-w-[80ch] py-12">
            <HeadingAnchor id="components">Components</HeadingAnchor>
            <ul className="mt-2 grid grid-cols-2 gap-2">
                {componentPages.map(({ slug, title }) => (
                    <li key={slug}>
                        <Link
                            to="/components/$components"
                            params={{ components: slug }}
                            className="block font-medium hover:underline"
                        >
                            {title}
                        </Link>
                    </li>
                ))}
            </ul>
        </main>
    );
}
