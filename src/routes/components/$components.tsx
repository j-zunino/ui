import { loadComponentPage } from "@/lib/content";
import { createFileRoute, notFound } from "@tanstack/react-router";

export const Route = createFileRoute("/components/$components")({
    loader: async ({ params }) => {
        const loadPage = loadComponentPage(params.components);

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
        <article className="typeset typeset-docs mx-auto w-full max-w-[80ch]">
            <Page />
        </article>
    );
}
