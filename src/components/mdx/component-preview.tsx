import type { ComponentProps, ReactNode } from "react";
import { Component } from "react";
import { cn } from "@/lib/utils";

/** Catches render errors so one bad demo doesn't blank the page. */
class PreviewErrorBoundary extends Component<
    { children: ReactNode },
    { hasError: boolean }
> {
    state = { hasError: false };

    static getDerivedStateFromError() {
        return { hasError: true };
    }

    render() {
        return this.state.hasError ? (
            <p className="text-sm text-destructive">
                Something went wrong rendering this preview.
            </p>
        ) : (
            this.props.children
        );
    }
}

export function ComponentPreview({
    children,
    className,
    previewClassName,
    ...props
}: ComponentProps<"div"> & {
    previewClassName?: string;
}) {
    const card = (
        <div
            data-slot="component-preview"
            className={cn("flex flex-col overflow-hidden bg-card", className)}
            {...props}
        >
            <div
                className={cn(
                    "flex min-h-72 items-center justify-center p-10",
                    previewClassName,
                )}
            >
                <PreviewErrorBoundary>{children}</PreviewErrorBoundary>
            </div>
        </div>
    );

    return (
        <figure data-not-typeset className="my-6 flex flex-col gap-3">
            {card}
        </figure>
    );
}
