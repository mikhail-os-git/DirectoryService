import { Button } from "@/shared/ui/button";
import { Popover, PopoverContent, PopoverTrigger } from "@/shared/ui/popover";
import { Filter } from "lucide-react";

export type AppPopoverProps = {
    label: string;
    children: React.ReactNode;
};

export function AppPopover({ label, children }: AppPopoverProps) {
    return (
        <Popover>
            <PopoverTrigger asChild>
                <Button variant="outline">
                    <Filter aria-hidden />
                    {label}
                </Button>
            </PopoverTrigger>
            <PopoverContent className="w-80">{children}</PopoverContent>
        </Popover>
    );
}
