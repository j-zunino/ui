import { createFileRoute, notFound } from "@tanstack/react-router";

const pages = import.meta.glob<{ default: React.ComponentType }>(
    "/src/content/components/**/*.mdx",
);

export const Route = createFileRoute("/components/$comp")({
    loader: async ({ params }) => {
        const loadPage = pages[`/src/content/components/${params.comp}.mdx`];

        if (!loadPage) throw notFound();

        return {
            Page: (await loadPage()).default,
        };
    },
    component: RouteComponent,
});

function RouteComponent() {
    const { Page } = Route.useLoaderData();

    return (
        <article className="typeset">
            <Page />
        </article>
    );
}
