import * as React from "react";
import { Input as InputPrimitive } from "@base-ui/react/input";
import { cn } from "cn";

// TODO:
//     - Style type: file
//     - Style state: disabled, invalid

function Input({ className, type, ...props }: React.ComponentProps<"input">) {
    return (
        <InputPrimitive
            type={type}
            data-slot="input"
            className={cn(
                [
                    "h-7 w-full min-w-0 border-2 border-border px-1.5 text-base",
                    "ring-primary/40 outline-none dark:ring-primary/20",
                    "focus-visible:border-primary focus-visible:ring-3",
                    "placeholder:text-muted-foreground",
                    "disabled:pointer-events-none disabled:cursor-not-allowed disabled:opacity-50",
                    "aria-invalid:border-destructive aria-invalid:text-destructive aria-invalid:ring-destructive/40! aria-invalid:focus-visible:border-destructive",
                ],
                className,
            )}
            {...props}
        />
    );
}

export { Input };
