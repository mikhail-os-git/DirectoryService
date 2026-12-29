import { Button } from "@/shared/ui/button";
import { Popover, PopoverContent, PopoverTrigger } from "@/shared/ui/popover";
import { ReactNode } from "react";

export type AppPopoverProps = {
    icon?: ReactNode;
    label: string;
    children: ReactNode;
};

export function AppPopover({ label, icon, children }: AppPopoverProps) {
    return (
        <Popover>
            <PopoverTrigger asChild>
                <Button variant="outline">
                    {icon}
                    {label}
                </Button>
            </PopoverTrigger>
            <PopoverContent className="w-80">{children}</PopoverContent>
        </Popover>
    );
}
