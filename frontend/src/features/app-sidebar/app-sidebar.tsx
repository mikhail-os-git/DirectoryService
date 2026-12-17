"use client";
import Link from "next/link";
import { ISidebarMenu, TSidebarMenuItem } from "./app-sidebar-types";
import { usePathname } from "next/navigation";
import {
    Sidebar,
    SidebarContent,
    SidebarFooter,
    SidebarGroup,
    SidebarGroupContent,
    SidebarGroupLabel,
    SidebarHeader,
    SidebarMenu,
    SidebarMenuButton,
    SidebarMenuItem,
    SidebarTrigger,
} from "@/shared/ui/sidebar";
import { cn } from "cn";
import { Suspense } from "react";

function checkIsActive(path: string, item: TSidebarMenuItem): boolean {
    if (!item.hasLink) return false;
    if (item.href === "/") return path === "/";
    return path === item.href || path.startsWith(`${item.href}/`);
}

export function AppSidebar({ groups, sidebarProps, triggerProps }: ISidebarMenu) {
    const headerGroups = groups.filter((g) => g.typeContent === "header");
    const contentGroups = groups.filter((g) => g.typeContent === "content");
    const footerGroups = groups.filter((g) => g.typeContent === "footer");

    return (
        <Sidebar {...sidebarProps}>
            <SidebarHeader>
                <SidebarTrigger
                    {...triggerProps}
                    className={cn(
                        "hover:bg-gray-50 text-white py-2 px-4 rounded",
                        triggerProps?.className,
                    )}
                />
                {headerGroups.map((group, idx) => (
                    <SidebarMenu key={group.title ?? `header-${idx}`} className={group.className}>
                        {group.items.map((item) => (
                            // <SidebarItemNode
                            //   key={item.title}
                            //   item={item}
                            //   isActive={checkIsActive(path, item)}
                            // />
                            <SidebarItem key={item.title} item={item} />
                        ))}
                    </SidebarMenu>
                ))}
            </SidebarHeader>

            {contentGroups.length > 0 && (
                <SidebarContent>
                    {contentGroups.map((group, idx) => (
                        <SidebarGroup
                            key={group.title ?? `content-${idx}`}
                            className={group.className}
                        >
                            {group.title && <SidebarGroupLabel>{group.title}</SidebarGroupLabel>}
                            <SidebarGroupContent>
                                <SidebarMenu>
                                    {group.items.map((item) => (
                                        // <SidebarItemNode
                                        //   key={item.title}
                                        //   item={item}
                                        //   isActive={checkIsActive(path, item)}
                                        // />
                                        <SidebarItem key={item.title} item={item} />
                                    ))}
                                </SidebarMenu>
                            </SidebarGroupContent>
                        </SidebarGroup>
                    ))}
                </SidebarContent>
            )}

            {footerGroups.length > 0 && (
                <SidebarFooter>
                    {footerGroups.map((group, idx) => (
                        <SidebarMenu
                            key={group.title ?? `footer-${idx}`}
                            className={group.className}
                        >
                            {group.items.map((item) => (
                                // <SidebarItemNode
                                //   key={item.title}
                                //   item={item}
                                //   isActive={checkIsActive(path, item)}
                                // />
                                <SidebarItem key={item.title} item={item} />
                            ))}
                        </SidebarMenu>
                    ))}
                </SidebarFooter>
            )}
        </Sidebar>
    );
}

function SidebarItemNode({ item, isActive }: { item: TSidebarMenuItem; isActive: boolean }) {
    const content = item.isLarge ? (
        <>
            <div className="flex aspect-square size-8 items-center justify-center">{item.icon}</div>
            <div className="grid flex-1 text-left text-sm leading-tight">
                <span className="truncate font-semibold">{item.title}</span>
            </div>
        </>
    ) : (
        <>
            {item.icon}
            <span>{item.title}</span>
        </>
    );

    return (
        <SidebarMenuItem>
            {item.hasLink ? (
                <SidebarMenuButton
                    size={item.isLarge ? "lg" : "default"}
                    tooltip={item.title}
                    isActive={isActive}
                    asChild
                >
                    <Link href={item.href}>{content}</Link>
                </SidebarMenuButton>
            ) : (
                <SidebarMenuButton size={item.isLarge ? "lg" : "default"} tooltip={item.title}>
                    {content}
                </SidebarMenuButton>
            )}
        </SidebarMenuItem>
    );
}

function SidebarItem({ item }: { item: TSidebarMenuItem }) {
    return (
        <Suspense fallback={<SidebarItemNode item={item} isActive={false} />}>
            <ActiveSidebarItem item={item} />
        </Suspense>
    );
}

function ActiveSidebarItem({ item }: { item: TSidebarMenuItem }) {
    const path = usePathname();
    return <SidebarItemNode item={item} isActive={checkIsActive(path, item)} />;
}
