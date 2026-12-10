import { Sidebar, SidebarTrigger } from "@/shared/ui/sidebar";


export interface ISidebarMenu {
  groups: ISidebarMenuGroup[];
  sidebarProps?: SidebarProps;
  triggerProps?: TriggerProps;
}

export type TSidebarContentType = "header" | "content" | "footer";

export type WithLink = {
  hasLink: true;
  href: string;
  isActive?: boolean
};

export type WithoutLink = {
  hasLink: false;
  href?: never;
  isActive?: never
};

export type TSidebarMenuItem = (WithLink | WithoutLink) & {
  title: string;
  icon?: React.ReactNode;
  isLarge?: boolean;
};

export interface ISidebarMenuGroup {
  typeContent: TSidebarContentType;
  title?: string;
  items: TSidebarMenuItem[];
  className?: string;
}

export type SidebarProps = React.ComponentProps<typeof Sidebar>;
export type TriggerProps = React.ComponentProps<typeof SidebarTrigger>;