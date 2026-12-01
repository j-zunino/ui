import { mdxComponents } from "@/components/mdx/mdx-components";
import { Button } from "@/components/ui/button";
import { SidebarInset, SidebarProvider } from "@/components/ui/sidebar";
import { WebSidebar } from "@/components/web/sidebar";
import { MDXProvider } from "@mdx-js/react";
import { Link, Outlet, createRootRoute } from "@tanstack/react-router";

export const Route = createRootRoute({
    component: Root,
    notFoundComponent: () => (
        <main className="p-2">
            <h1 className="font-bold">404 - nothing here</h1>
            <Button
                variant="link"
                render={<Link to="/" />}
                nativeButton={false}
            >
                go back
            </Button>
        </main>
    ),
});

function Root() {
    return (
        <SidebarProvider>
            <WebSidebar />

            <SidebarInset>
                <MDXProvider components={mdxComponents}>
                    <Outlet />
                </MDXProvider>
            </SidebarInset>
        </SidebarProvider>
    );
}
