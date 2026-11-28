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
                    "relative flex size-4 shrink-0 items-center justify-center border-2 border-primary outline-none",
                    "data-checked:bg-primary data-checked:text-primary-foreground",
                    "ring-primary/40 outline-none focus-visible:ring-3 dark:ring-primary/20",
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
