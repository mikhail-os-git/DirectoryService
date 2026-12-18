import { AppSidebar } from "@/shared/components/app/app-sidebar/app-sidebar";
import { ISidebarMenu } from "@/shared/components/app/app-sidebar/app-sidebar-types";
import { ROUTES } from "@/shared/config/routes";
import { SidebarProvider, SidebarInset } from "@/shared/ui/sidebar";
import { TooltipProvider } from "@/shared/ui/tooltip";
import { DiagramFlowHorizontal, Locate, UserGroup, Landmark } from "lucide-react";

export const SIDEBAR_CONFIG: ISidebarMenu = {
    sidebarProps: {
        variant: "floating",
        collapsible: "icon",
    },
    groups: [
        {
            typeContent: "header",
            items: [
                {
                    title: "Directory Service",
                    hasLink: true,
                    href: ROUTES.home,
                    icon: <DiagramFlowHorizontal className="size-4" />,
                    isLarge: true,
                },
            ],
        },
        {
            typeContent: "content",
            title: "Entities",
            items: [
                {
                    title: "Locations",
                    hasLink: true,
                    href: ROUTES.locations,
                    icon: <Locate />,
                },
                {
                    title: "Positions",
                    hasLink: true,
                    href: ROUTES.positions,
                    icon: <UserGroup />,
                },
                {
                    title: "Departments",
                    hasLink: true,
                    href: ROUTES.departments,
                    icon: <Landmark />,
                },
            ],
        },
    ],
};

export default function MainSidebar({ children }: { children: React.ReactNode }) {
    return (
        <TooltipProvider delayDuration={0}>
            <SidebarProvider>
                <AppSidebar
                    groups={SIDEBAR_CONFIG.groups}
                    sidebarProps={SIDEBAR_CONFIG.sidebarProps}
                    triggerProps={SIDEBAR_CONFIG.triggerProps}
                />
                <SidebarInset>{children}</SidebarInset>
            </SidebarProvider>
        </TooltipProvider>
    );
}
