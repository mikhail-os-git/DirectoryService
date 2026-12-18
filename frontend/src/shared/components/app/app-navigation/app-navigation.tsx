import {
    NavigationMenu,
    NavigationMenuContent,
    NavigationMenuItem,
    NavigationMenuLink,
    NavigationMenuList,
    NavigationMenuTrigger,
    navigationMenuTriggerStyle,
} from "@/shared/ui/navigation-menu";
import { cn } from "@/shared/lib/utils";
import Link from "next/link";
import React from "react";

type TMenuProps = React.ComponentProps<typeof NavigationMenu>;
type TListProps = React.ComponentProps<typeof NavigationMenuList>;
type TItemProps = React.ComponentProps<typeof NavigationMenuItem>;
type TContentProps = React.ComponentProps<typeof NavigationMenuContent>;
type TTriggerProps = React.ComponentProps<typeof NavigationMenuTrigger>;
type TUlProps = React.ComponentProps<"ul">;

export type TNavSubItem = Omit<React.ComponentProps<"li">, "title" | "children"> & {
    title: string;
    href: string;
    description?: React.ReactNode;
};

type TNavItemWithTrigger = {
    hasTrigger: true;
    title: string;
    elements: TNavSubItem[];
    triggerProps?: TTriggerProps;
    contentProps?: TContentProps;
    ulProps?: TUlProps;
    href?: never;
};

type TNavItemWithoutTrigger = {
    hasTrigger: false;
    title: string;
    href: string;
    elements?: never;
    triggerProps?: never;
    contentProps?: never;
    ulProps?: never;
};

export type TNavItem = (TNavItemWithTrigger | TNavItemWithoutTrigger) & {
    itemProps?: TItemProps;
};

export interface IAppNavigationProps {
    items: TNavItem[];
    menuProps?: TMenuProps;
    listProps?: TListProps;
}

export default function AppNavigation({ items, menuProps, listProps }: IAppNavigationProps) {
    return (
        <NavigationMenu {...menuProps}>
            <NavigationMenuList {...listProps}>
                {items.map((item) => (
                    <NavigationMenuItem key={item.title} {...item.itemProps}>
                        {item.hasTrigger ? (
                            <>
                                <NavigationMenuTrigger {...item.triggerProps}>
                                    {item.title}
                                </NavigationMenuTrigger>
                                <NavigationMenuContent {...item.contentProps}>
                                    <ul
                                        {...item.ulProps}
                                        className={cn(
                                            "grid w-96 gap-2 p-2",
                                            item.ulProps?.className,
                                        )}
                                    >
                                        {item.elements.map((subItem) => (
                                            <ListItem key={subItem.title} {...subItem} />
                                        ))}
                                    </ul>
                                </NavigationMenuContent>
                            </>
                        ) : (
                            <NavigationMenuLink asChild className={navigationMenuTriggerStyle()}>
                                <Link href={item.href}>{item.title}</Link>
                            </NavigationMenuLink>
                        )}
                    </NavigationMenuItem>
                ))}
            </NavigationMenuList>
        </NavigationMenu>
    );
}

function ListItem({ title, description, href, className, ...props }: TNavSubItem) {
    return (
        <li {...props}>
            <NavigationMenuLink asChild>
                <Link
                    href={href}
                    className={cn(
                        "block select-none space-y-1 rounded-md p-3 leading-none no-underline outline-none transition-colors hover:bg-accent hover:text-accent-foreground focus:bg-accent focus:text-accent-foreground",
                        className,
                    )}
                >
                    <div className="flex flex-col gap-1 text-sm">
                        <div className="leading-none font-medium">{title}</div>
                        {description && (
                            <div className="line-clamp-2 text-muted-foreground">{description}</div>
                        )}
                    </div>
                </Link>
            </NavigationMenuLink>
        </li>
    );
}
