import { Button } from "@/components/ui/button";
import { CONFIG } from "@/config";
import { createFileRoute, Link } from "@tanstack/react-router";

export const Route = createFileRoute("/")({
    component: RouteComponent,
});

function RouteComponent() {
    return (
        <main className="flex h-svh w-full flex-col items-center justify-center">
            <div className="flex gap-2">
                <Button render={<Link to="/components" />} nativeButton={false}>
                    view components
                </Button>
                <Button
                    variant="link"
                    rel="noopener noreferrer"
                    render={<a href={CONFIG.link.github} target="_blank" />}
                    nativeButton={false}
                >
                    github
                </Button>
            </div>
        </main>
    );
}
