import { CONFIG } from "@/config.ts";
import { componentPages } from "@/lib/content";
import { Link, useRouterState } from "@tanstack/react-router";
import { useEffect } from "react";
import { Button } from "../ui/button";
import {
    Sidebar,
    SidebarContent,
    SidebarGroup,
    SidebarGroupContent,
    SidebarGroupLabel,
    SidebarHeader,
    SidebarMenu,
    SidebarMenuButton,
    SidebarMenuItem,
    useSidebar,
} from "../ui/sidebar";

function WebSidebarHeader() {
    return (
        <SidebarHeader className="flex flex-row items-center px-2 text-xl">
            <span>j-zunino</span>
            <span>//</span>
            <Button
                variant="link"
                className="text-xl"
                nativeButton={false}
                render={<a href={CONFIG.link.host} />}
            >
                ui
            </Button>
        </SidebarHeader>
    );
}

function WebSidebarMainNav() {
    return (
        <SidebarGroup>
            <SidebarGroupContent>
                <SidebarMenu>
                    {Object.values(CONFIG.nav).map((item) => (
                        <SidebarMenuItem key={item.href}>
                            <SidebarMenuButton
                                render={
                                    <Link
                                        to={item.href}
                                        activeProps={{ "data-active": true }}
                                    />
                                }
                            >
                                {item.label}
                            </SidebarMenuButton>
                        </SidebarMenuItem>
                    ))}
                </SidebarMenu>
            </SidebarGroupContent>
        </SidebarGroup>
    );
}

function WebSidebarComponentsNav() {
    return (
        <SidebarGroup>
            <SidebarGroupLabel>components</SidebarGroupLabel>
            <SidebarGroupContent>
                <SidebarMenu>
                    {componentPages.map(({ slug, title }) => (
                        <SidebarMenuItem key={slug}>
                            <SidebarMenuButton
                                render={
                                    <Link
                                        to="/components/$components"
                                        params={{ components: slug }}
                                        activeProps={{ "data-active": true }}
                                    />
                                }
                            >
                                {title}
                            </SidebarMenuButton>
                        </SidebarMenuItem>
                    ))}
                </SidebarMenu>
            </SidebarGroupContent>
        </SidebarGroup>
    );
}

function WebSidebar() {
    const { setOpenMobile } = useSidebar();
    const pathname = useRouterState({ select: (s) => s.location.pathname });

    useEffect(() => {
        setOpenMobile(false);
    }, [pathname, setOpenMobile]);

    return (
        <Sidebar>
            <WebSidebarHeader />
            <SidebarContent>
                <WebSidebarMainNav />
                <WebSidebarComponentsNav />
            </SidebarContent>
        </Sidebar>
    );
}

export { WebSidebar };
