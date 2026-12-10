"use client"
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
} from "../../ui/sidebar";
import { cn } from "@/shared/lib/utils";
import Link from "next/link";
import { ISidebarMenu, TSidebarMenuItem } from "./app-sidebar-types";


export function AppSidebar({ groups, sidebarProps, triggerProps }: ISidebarMenu) {
  const headerGroups = groups.filter((g) => g.typeContent === "header");
  const contentGroups = groups.filter((g) => g.typeContent === "content");
  const footerGroups = groups.filter((g) => g.typeContent === "footer");

  return (
    <Sidebar {...sidebarProps}>


      { (
        <SidebarHeader>
        <SidebarTrigger
          {...triggerProps} 
          className={cn("hover:bg-gray-50 text-white py-2 px-4 rounded", triggerProps?.className)}
        />
          {headerGroups.length > 0 && headerGroups.map((group, idx) => (
            <SidebarMenu key={group.title ?? `header-${idx}`} className={group.className}>
              {group.items.map((item) => (
                <SidebarItemNode key={item.title} item={item} />
              ))}
            </SidebarMenu>
          ))}
        </SidebarHeader>
      )}

      {contentGroups.length > 0 && (
        <SidebarContent>
          {contentGroups.map((group, idx) => (
            <SidebarGroup key={group.title ?? `content-${idx}`} className={group.className}>
              {group.title && <SidebarGroupLabel>{group.title}</SidebarGroupLabel>}
              <SidebarGroupContent>
                <SidebarMenu>
                  {group.items.map((item) => (
                    <SidebarItemNode key={item.title} item={item} />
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
            <SidebarMenu key={group.title ?? `footer-${idx}`} className={group.className}>
              {group.items.map((item) => (
                <SidebarItemNode key={item.title} item={item} />
              ))}
            </SidebarMenu>
          ))}
        </SidebarFooter>
      )}
    </Sidebar>
  );
}

function SidebarItemNode({ item }: { item: TSidebarMenuItem }) {
  const content = item.isLarge ? (
    <>
      <div className="flex aspect-square size-8 items-center justify-center">
        {item.icon}
      </div>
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
        <SidebarMenuButton size={item.isLarge ? "lg" : "default"} tooltip={item.title} asChild>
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