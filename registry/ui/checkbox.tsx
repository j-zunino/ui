import { Checkbox as CheckboxPrimitive } from "@base-ui/react/checkbox";
import { IconCheck } from "@tabler/icons-react";
import { cn } from "cn";

// TODO: Adjust after adding fields

function Checkbox({ className, ...props }: CheckboxPrimitive.Root.Props) {
    return (
        <CheckboxPrimitive.Root
            data-slot="checkbox"
            className={cn(
                [
                    "relative flex size-4 shrink-0 items-center justify-center border-2 border-border outline-none",
                    "data-checked:border-primary data-checked:bg-primary data-checked:text-primary-foreground",
                    "ring-primary/40 outline-none focus-visible:border-primary focus-visible:ring-3 dark:ring-primary/20",
                    "data-disabled:pointer-events-none data-disabled:cursor-not-allowed data-disabled:opacity-50",
                    "aria-invalid:border-destructive aria-invalid:ring-2 aria-invalid:ring-destructive/40 aria-invalid:focus-visible:border-destructive aria-invalid:data-checked:bg-destructive",
                ],
                className,
            )}
            {...props}
        >
            <CheckboxPrimitive.Indicator
                data-slot="checkbox-indicator"
                className="grid place-content-center text-current [&>svg]:size-4"
            >
                <IconCheck />
            </CheckboxPrimitive.Indicator>
        </CheckboxPrimitive.Root>
    );
}

export { Checkbox };
