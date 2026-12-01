import * as React from "react";
import { cn } from "cn";

// TODO: Style type: file

function Textarea({ className, ...props }: React.ComponentProps<"textarea">) {
    return (
        <textarea
            data-slot="textarea"
            className={cn(
                [
                    "field-sizing-content min-h-[2lh] w-full min-w-0 border-2 border-border px-1.5 text-base",
                    "ring-primary/40 outline-none dark:ring-primary/20",
                    "focus-visible:border-primary focus-visible:ring-3",
                    "placeholder:text-muted-foreground",
                    "disabled:cursor-not-allowed disabled:opacity-50",
                    "aria-invalid:border-destructive aria-invalid:text-destructive aria-invalid:ring-destructive/40! aria-invalid:focus-visible:border-destructive",
                ],
                className,
            )}
            {...props}
        />
    );
}

export { Textarea };
