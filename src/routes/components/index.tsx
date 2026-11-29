import { componentPages } from "@/lib/content";
import { Link, createFileRoute } from "@tanstack/react-router";

export const Route = createFileRoute("/components/")({
    component: RouteComponent,
});

function RouteComponent() {
    return (
        <main>
            <ul>
                {componentPages.map(({ slug, title }) => (
                    <li key={slug}>
                        <Link
                            to="/components/$components"
                            params={{ components: slug }}
                            className="font-medium hover:underline"
                        >
                            {title}
                        </Link>
                    </li>
                ))}
            </ul>
        </main>
    );
}
