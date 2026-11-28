import { CONFIG } from "@/config.ts";
import { Link } from "@tanstack/react-router";
import { Button } from "../ui/button";
import {
    Sidebar,
    SidebarContent,
    SidebarGroup,
    SidebarGroupContent,
    SidebarHeader,
    SidebarMenu,
    SidebarMenuButton,
    SidebarMenuItem,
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

function WebSidebarNav() {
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

function WebSidebar() {
    return (
        <Sidebar>
            <WebSidebarHeader />
            <SidebarContent>
                <WebSidebarNav />
            </SidebarContent>
        </Sidebar>
    );
}

export { WebSidebar };
