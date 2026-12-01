import { loadComponentPage } from "@/lib/content";
import { createFileRoute, notFound } from "@tanstack/react-router";

export const Route = createFileRoute("/components/$components")({
    loader: async ({ params }) => {
        const page = loadComponentPage(params.components);

        if (!page) throw notFound();

        const { default: Page } = await page.load();

        return {
            Page,
            title: page.frontmatter.title,
            description: page.frontmatter.description,
        };
    },
    component: RouteComponent,
});

function RouteComponent() {
    const { Page, title, description } = Route.useLoaderData();

    return (
        <div className="mx-auto w-full max-w-[80ch] py-12">
            <article className="typeset typeset-docs">
                <header>
                    <h1>{title}</h1>
                    {description && (
                        <p className="m-0 text-muted-foreground">
                            {description}
                        </p>
                    )}
                </header>
                <Page />
            </article>
        </div>
    );
}
