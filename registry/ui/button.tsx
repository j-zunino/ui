import { Button as ButtonPrimitive } from "@base-ui/react/button";
import { cva, type VariantProps } from "class-variance-authority";
import { cn } from "cn";

// TODO: Invalid state

const buttonVariants = cva(
    [
        "inline-flex shrink-0 items-center justify-center gap-1.5 border-2 border-transparent text-base font-medium select-none",
        "[&_svg]:pointer-events-none [&_svg]:shrink-0 [&_svg:not([class*='size-'])]:size-5",
        "ring-primary/40 outline-none focus-visible:ring-3 dark:ring-primary/20",
        "disabled:pointer-events-none disabled:cursor-not-allowed disabled:opacity-50",
    ],
    {
        variants: {
            variant: {
                default: [
                    "bg-primary text-primary-foreground",
                    "hover:bg-foreground",
                ],
                secondary: [
                    "text-foreground",
                    "hover:bg-foreground/10 hover:text-foreground",
                    // "focus-visible:bg-primary focus-visible:text-primary-foreground",
                ],
                ghost: [
                    "text-primary",
                    "hover:bg-primary hover:text-primary-foreground",
                    // "focus-visible:bg-primary focus-visible:text-primary-foreground",
                ],
                outline: [
                    "border-primary text-primary",
                    "hover:bg-primary hover:text-primary-foreground",
                    "focus-visible:bg-primary focus-visible:text-primary-foreground",
                ],
                link: [
                    "font-bold text-primary underline decoration-primary/20",
                    "hover:decoration-primary",
                    "focus-visible:bg-primary focus-visible:text-primary-foreground focus-visible:decoration-primary-foreground",
                ],
                destructive: [
                    "border-destructive text-destructive",
                    "hover:bg-destructive hover:text-primary-foreground",
                    "focus-visible:bg-destructive focus-visible:text-background focus-visible:ring-destructive/40 dark:focus-visible:ring-destructive/40",
                ],
            },
            size: {
                default: "h-7 px-2",
                icon: "size-7",
            },
        },
        defaultVariants: {
            variant: "default",
            size: "default",
        },
    },
);

function Button({
    className,
    variant = "default",
    size = "default",
    ...props
}: ButtonPrimitive.Props & VariantProps<typeof buttonVariants>) {
    return (
        <ButtonPrimitive
            data-slot="button"
            className={cn(buttonVariants({ variant, size, className }))}
            {...props}
        />
    );
}

export { Button, buttonVariants };
