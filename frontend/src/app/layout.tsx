import type { Metadata } from "next";
import { Geist, Geist_Mono, Inter } from "next/font/google";
import "./globals.css";
import { cn } from "@/shared/lib/utils";
import { SidebarInset, SidebarProvider, SidebarTrigger } from "@/shared/ui/sidebar";
import { useIsMobile } from "@/shared/lib/hooks/use-mobile";
import Header from "@/features/header/header";
import { DiagramFlowHorizontal, Landmark, Locate, UserGroup } from "lucide-react";
import { ROUTES } from "@/shared/config/routes";
import { TooltipProvider } from "@/shared/ui/tooltip";
import { AppSidebar } from "@/features/app-sidebar/app-sidebar";
import { ISidebarMenu } from "@/features/app-sidebar/app-sidebar-types";

const inter = Inter({ subsets: ["latin"], variable: "--font-sans" });

const geistMono = Geist_Mono({
    variable: "--font-geist-mono",
    subsets: ["latin"],
});

export const metadata: Metadata = {
    title: "Directory Service",
    description: "Admin Space - Directory Service",
};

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

export default function RootLayout({ children }: LayoutProps<"/">) {
    return (
        <html
            lang="en"
            className={cn("h-full antialiased font-sans dark", inter.variable, geistMono.variable)}
        >
            <body className="min-h-full flex flex-col">
                <TooltipProvider delayDuration={0}>
                    <SidebarProvider>
                        <AppSidebar
                            groups={SIDEBAR_CONFIG.groups}
                            sidebarProps={SIDEBAR_CONFIG.sidebarProps}
                            triggerProps={SIDEBAR_CONFIG.triggerProps}
                        />
                        <SidebarInset>
                            <Header />
                            <main className="mx-auto w-full max-w-5xl p-4">{children}</main>
                        </SidebarInset>
                    </SidebarProvider>
                </TooltipProvider>
            </body>
        </html>
    );
}
