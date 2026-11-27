import { mergeProps } from "@base-ui/react/merge-props";
import { useRender } from "@base-ui/react/use-render";
import { cn } from "cn";
import * as React from "react";
import { buttonVariants } from "./button";

// TODO:
//     Context & state
//     - SidebarContext + useSidebar (state, open, setOpen, openMobile, setOpenMobile, isMobile, toggleSidebar)
//     - SidebarProvider: defaultOpen, open, onOpenChange
//     - Keyboard shortcut
//     - Cookie persistence
//     - Mobile sheet (openMobile)
//
//     Sidebar
//     - data-state, data-collapsible
//
//     Components
//     - SidebarTrigger
//     - SidebarRail
//     - SidebarGroupAction
//     - SidebarMenuAction
//     - SidebarMenuBadge
//     - SidebarSeparator
//     - SidebarInput
//
//     SidebarMenuButton
//     - peer/menu-button class so MenuAction and MenuBadge can position/hover
//     - Replace isActive with aria-current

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

function SidebarProvider({ className, ...props }: React.ComponentProps<"div">) {
    return (
        <div
            data-slot="sidebar-provider"
            style={
                {
                    "--sidebar-width": CONFIG.size.desktop,
                    "--sidebar-width-mobile": CONFIG.size.mobile,
                } as React.CSSProperties
            }
            className={cn("flex min-h-svh w-full", className)}
            {...props}
        />
    );
}

function Sidebar({ className, ...props }: React.ComponentProps<"aside">) {
    return (
        <aside
            data-slot="sidebar"
            className={cn(
                "sticky top-0 hidden h-svh w-(--sidebar-width) shrink-0 flex-col gap-2 self-start bg-sidebar md:flex",
                className,
            )}
            {...props}
        />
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

function SidebarSection({
    slot,
    className,
    ...props
}: React.ComponentProps<"div"> & { slot: string }) {
    return (
        <div
            data-slot={slot}
            className={cn("flex flex-col p-2", className)}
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
            className={cn(
                "relative flex w-full min-w-0 flex-col px-2",
                className,
            )}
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
                    "flex pl-2 text-sm text-muted-foreground",
                    className,
                ),
            },
            props,
        ),
        state: { slot: "sidebar-group-label" },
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
            className={cn("relative", className)}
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
                        buttonVariants({
                            variant: isActive ? "default" : "ghost",
                        }),
                        "w-full justify-start",
                        !isActive && "text-sidebar-foreground",
                    ],
                    className,
                ),
            },
            props,
        ),
        state: {
            slot: "sidebar-menu-button",
            active: isActive,
        },
    });
}

//
function SidebarMenuSub({ className, ...props }: React.ComponentProps<"ul">) {
    return (
        <ul
            data-slot="sidebar-menu-sub"
            data-sidebar="menu-sub"
            className={cn(
                "ml-4.5 flex min-w-0 flex-col border-l border-sidebar-border",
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
            className={cn("relative inline-flex pl-2", className)}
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
    SidebarGroupContent,
    SidebarGroupLabel,
    SidebarHeader,
    SidebarInset,
    SidebarMenu,
    SidebarMenuButton,
    SidebarMenuItem,
    SidebarMenuSub,
    SidebarMenuSubButton,
    SidebarMenuSubItem,
    SidebarProvider,
};
