import { mdxComponents } from "@/components/mdx/mdx-components";
import { Button } from "@/components/ui/button";
import {
    SidebarInset,
    SidebarProvider,
    SidebarTrigger,
} from "@/components/ui/sidebar";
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
                <header className="sticky top-0 z-40 flex h-11 shrink-0 items-center gap-2 bg-background">
                    <div className="mx-auto flex w-full px-2">
                        <SidebarTrigger />
                    </div>
                </header>

                <MDXProvider components={mdxComponents}>
                    <main className="mx-auto w-full max-w-[80ch] px-4 py-12">
                        <Outlet />
                    </main>
                </MDXProvider>
            </SidebarInset>
        </SidebarProvider>
    );
}
