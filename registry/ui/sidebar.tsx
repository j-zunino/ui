import { Button, buttonVariants } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Separator } from "@/components/ui/separator";
import {
    Sheet,
    SheetContent,
    SheetDescription,
    SheetHeader,
    SheetTitle,
} from "@/components/ui/sheet";
import { mergeProps } from "@base-ui/react/merge-props";
import { useRender } from "@base-ui/react/use-render";
import { IconLayoutSidebar } from "@tabler/icons-react";
import { cn } from "cn";
import * as React from "react";
import { useEventCallback, useMediaQuery } from "usehooks-ts";

// TODO:
//     - Adjust SidebarGroupLabel & SidebarGroupAction
//
//     Components
//     - SidebarRail
//     - SidebarMenuBadge
//
//     SidebarMenuButton
//     - isActive sets aria-current="page" for navigation items
//
// NOTE:
//     - Shortcut: bind useSidebar().toggleSidebar  to (useEventListener, TanStack Hotkeys, etc.)

const CONFIG = {
    cookie: {
        name: "sidebar-state",
        max_age: 60 * 60 * 24 * 7,
    },
    size: {
        desktop: "16rem",
        mobile: "18rem",
    },
};

const MOBILE_BREAKPOINT = 768;

function readSidebarCookie(): boolean | undefined {
    if (typeof document === "undefined") return undefined;
    const match = document.cookie.match(
        new RegExp(`(?:^|;\\s*)${CONFIG.cookie.name}=(true|false)`),
    );
    return match ? match[1] === "true" : undefined;
}

function useIsMobile() {
    return useMediaQuery(`(max-width: ${MOBILE_BREAKPOINT - 1}px)`, {
        defaultValue: false,
    });
}

type SidebarContextValue = {
    isMobile: boolean;
    open: boolean;
    setOpen: (open: boolean) => void;
    openMobile: boolean;
    setOpenMobile: (open: boolean) => void;
    toggleSidebar: () => void;
};

const SidebarContext = React.createContext<SidebarContextValue | null>(null);

function useSidebar() {
    const context = React.useContext(SidebarContext);
    if (!context) {
        throw new Error("useSidebar must be used within a SidebarProvider.");
    }

    return context;
}

function SidebarProvider({
    defaultOpen,
    open: openProp,
    onOpenChange,
    className,
    style,
    ...props
}: React.ComponentProps<"div"> & {
    defaultOpen?: boolean;
    open?: boolean;
    onOpenChange?: (open: boolean) => void;
}) {
    const [_open, _setOpen] = React.useState(
        () => defaultOpen ?? readSidebarCookie() ?? true,
    );
    const open = openProp ?? _open;
    const isMobile = useIsMobile();

    const [_openMobile, _setOpenMobile] = React.useState(false);

    const setOpen = useEventCallback((next: boolean) => {
        if (openProp === undefined) _setOpen(next);
        onOpenChange?.(next);
        document.cookie = `${CONFIG.cookie.name}=${next};path=/;max-age=${CONFIG.cookie.max_age}`;
    });

    const setOpenMobile = useEventCallback((next: boolean) => {
        _setOpenMobile(next);
    });

    const toggleSidebar = useEventCallback(() => {
        if (isMobile) {
            setOpenMobile(!_openMobile);
            return;
        }
        setOpen(!open);
    });

    const value = React.useMemo<SidebarContextValue>(
        () => ({
            isMobile,
            open,
            setOpen,
            openMobile: _openMobile,
            setOpenMobile,
            toggleSidebar,
        }),
        [isMobile, open, setOpen, _openMobile, setOpenMobile, toggleSidebar],
    );

    return (
        <SidebarContext.Provider value={value}>
            <div
                data-slot="sidebar-provider"
                style={
                    {
                        "--sidebar-width": CONFIG.size.desktop,
                        "--sidebar-width-mobile": CONFIG.size.mobile,
                        ...style,
                    } as React.CSSProperties
                }
                className={cn("flex min-h-svh w-full", className)}
                {...props}
            />
        </SidebarContext.Provider>
    );
}

function Sidebar({
    className,
    style,
    children,
    ...props
}: React.ComponentProps<"div">) {
    const { open, isMobile, openMobile, setOpenMobile } = useSidebar();

    if (isMobile) {
        return (
            <Sheet open={openMobile} onOpenChange={setOpenMobile}>
                <SheetContent
                    data-slot="sidebar"
                    data-state={openMobile ? "open" : "closed"}
                    side="left"
                    showCloseButton={false}
                    style={
                        {
                            "--sidebar-width-mobile": CONFIG.size.mobile,
                            ...style,
                        } as React.CSSProperties
                    }
                    className={cn(
                        "w-(--sidebar-width-mobile) gap-2 bg-sidebar p-0 data-[side=left]:w-(--sidebar-width-mobile)",
                        className,
                    )}
                    {...props}
                >
                    <SheetHeader className="sr-only">
                        <SheetTitle>Sidebar</SheetTitle>
                        <SheetDescription>
                            Displays the mobile sidebar.
                        </SheetDescription>
                    </SheetHeader>
                    {children}
                </SheetContent>
            </Sheet>
        );
    }

    return (
        <aside
            data-slot="sidebar"
            data-state={open ? "open" : "closed"}
            style={style}
            className={cn(
                "sticky top-0 flex h-svh w-(--sidebar-width) shrink-0 flex-col gap-2 self-start bg-sidebar",
                "data-[state=closed]:hidden",
                className,
            )}
            {...props}
        >
            {children}
        </aside>
    );
}

function SidebarTrigger({
    className,
    onClick,
    ...props
}: React.ComponentProps<typeof Button>) {
    const { isMobile, open, openMobile, toggleSidebar } = useSidebar();

    return (
        <Button
            data-slot="sidebar-trigger"
            variant="secondary"
            size="icon"
            aria-expanded={isMobile ? openMobile : open}
            className={cn(className)}
            onClick={(event) => {
                onClick?.(event);
                toggleSidebar();
            }}
            {...props}
        >
            <IconLayoutSidebar />
            <span className="sr-only">Toggle sidebar</span>
        </Button>
    );
}

function SidebarInset({ className, ...props }: React.ComponentProps<"main">) {
    return (
        <main
            data-slot="sidebar-inset"
            className={cn(
                "relative flex min-w-0 flex-1 flex-col bg-background",
                className,
            )}
            {...props}
        />
    );
}

function SidebarInput(props: React.ComponentProps<typeof Input>) {
    return <Input data-slot="sidebar-input" {...props} />;
}

function SidebarSeparator(props: React.ComponentProps<typeof Separator>) {
    return <Separator data-slot="sidebar-separator" {...props} />;
}

function SidebarSection({
    slot,
    className,
    ...props
}: React.ComponentProps<"div"> & { slot: string }) {
    return (
        <div
            data-slot={slot}
            className={cn("flex flex-col gap-2", className)}
            {...props}
        />
    );
}

function SidebarHeader(props: React.ComponentProps<"div">) {
    return <SidebarSection slot="sidebar-header" {...props} />;
}

function SidebarFooter(props: React.ComponentProps<"div">) {
    return <SidebarSection slot="sidebar-footer" {...props} />;
}

function SidebarContent({ className, ...props }: React.ComponentProps<"div">) {
    return (
        <div
            data-slot="sidebar-content"
            className={cn(
                "no-scrollbar flex min-h-0 flex-1 flex-col gap-y-2 overflow-auto",
                className,
            )}
            {...props}
        />
    );
}

function SidebarGroup({ className, ...props }: React.ComponentProps<"div">) {
    return (
        <div
            data-slot="sidebar-group"
            className={cn("relative flex w-full min-w-0 flex-col", className)}
            {...props}
        />
    );
}

function SidebarGroupLabel({
    render,
    className,
    ...props
}: useRender.ComponentProps<"div">) {
    return useRender({
        defaultTagName: "div",
        render,
        props: mergeProps<"div">(
            {
                className: cn(
                    "flex h-7 items-end pl-2 text-sm text-muted-foreground",
                    className,
                ),
            },
            props,
        ),
        state: { slot: "sidebar-group-label" },
    });
}

function SidebarGroupAction({
    className,
    render,
    ...props
}: useRender.ComponentProps<"button"> & React.ComponentProps<"button">) {
    return useRender({
        defaultTagName: "button",
        props: mergeProps<"button">(
            {
                className: cn(
                    [
                        buttonVariants({ variant: "secondary", size: "icon" }),
                        "absolute inset-e-0 top-0 z-40",
                    ],
                    className,
                ),
            },
            props,
        ),
        render,
        state: {
            slot: "sidebar-group-action",
            sidebar: "group-action",
        },
    });
}

function SidebarGroupContent({
    className,
    ...props
}: React.ComponentProps<"div">) {
    return (
        <div
            data-slot="sidebar-group-content"
            className={cn("w-full", className)}
            {...props}
        />
    );
}

function SidebarMenu({ className, ...props }: React.ComponentProps<"ul">) {
    return (
        <ul
            data-slot="sidebar-menu"
            className={cn("flex w-full min-w-0 flex-col", className)}
            {...props}
        />
    );
}

function SidebarMenuItem({ className, ...props }: React.ComponentProps<"li">) {
    return (
        <li
            data-slot="sidebar-menu-item"
            className={cn("relative flex flex-col", className)}
            {...props}
        />
    );
}

function SidebarMenuButton({
    render,
    isActive,
    className,
    ...props
}: useRender.ComponentProps<"button"> & { isActive?: boolean }) {
    return useRender({
        defaultTagName: "button",
        render,
        props: mergeProps<"button">(
            {
                className: cn(
                    [
                        buttonVariants({ variant: "secondary" }),
                        "peer/menu-button w-full justify-start",
                        "[&:has(+[data-sidebar=menu-action])]:pr-8 [&:has(>[data-sidebar=menu-action])]:pr-8",
                        "[&:has(+[data-sidebar=menu-action]:hover)]:bg-foreground/10 [&:has(>[data-sidebar=menu-action]:hover)]:bg-foreground/10",
                        "data-active:bg-foreground/10 [aria-current=page]:bg-foreground/10",
                    ],
                    className,
                ),
                "aria-current": isActive ? "page" : undefined,
            },
            props,
        ),
        state: {
            slot: "sidebar-menu-button",
            sidebar: "menu-button",
            active: isActive,
        },
    });
}

function SidebarMenuAction({
    className,
    render,
    ...props
}: useRender.ComponentProps<"button"> & React.ComponentProps<"button">) {
    return useRender({
        defaultTagName: "button",
        props: mergeProps<"button">(
            {
                className: cn(
                    [
                        buttonVariants({ variant: "secondary", size: "icon" }),
                        "absolute inset-e-0 top-0",
                        "opacity-0 peer-hover/menu-button:opacity-100 peer-focus-visible/menu-button:opacity-100 peer-data-active/menu-button:opacity-100 hover:opacity-100 focus-visible:opacity-100 pointer-coarse:opacity-100",
                    ],
                    className,
                ),
            },
            props,
        ),
        render,
        state: {
            slot: "sidebar-menu-action",
            sidebar: "menu-action",
        },
    });
}

function SidebarMenuSub({ className, ...props }: React.ComponentProps<"ul">) {
    return (
        <ul
            data-slot="sidebar-menu-sub"
            data-sidebar="menu-sub"
            className={cn(
                "ml-5 flex min-w-0 flex-col border-s border-sidebar-border",
                className,
            )}
            {...props}
        />
    );
}

function SidebarMenuSubItem({
    className,
    ...props
}: React.ComponentProps<"li">) {
    return (
        <li
            data-slot="sidebar-menu-sub-item"
            data-sidebar="menu-sub-item"
            className={cn("relative inline-flex pl-1.5", className)}
            {...props}
        />
    );
}

function SidebarMenuSubButton({
    render,
    className,
    ...props
}: React.ComponentProps<typeof SidebarMenuButton>) {
    return (
        <SidebarMenuButton
            className={cn(className)}
            render={render}
            {...props}
        />
    );
}

export {
    Sidebar,
    SidebarContent,
    SidebarFooter,
    SidebarGroup,
    SidebarGroupAction,
    SidebarGroupContent,
    SidebarGroupLabel,
    SidebarHeader,
    SidebarInput,
    SidebarInset,
    SidebarMenu,
    SidebarMenuAction,
    SidebarMenuButton,
    SidebarMenuItem,
    SidebarMenuSub,
    SidebarMenuSubButton,
    SidebarMenuSubItem,
    SidebarProvider,
    SidebarSeparator,
    SidebarTrigger,
    useSidebar,
};
