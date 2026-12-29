import { cn } from "@/shared/lib/utils";
import {
    Dialog,
    DialogContent,
    DialogDescription,
    DialogFooter,
    DialogHeader,
    DialogTitle,
    DialogTrigger,
} from "@/shared/ui/dialog";
import { ComponentProps, ReactNode } from "react";

interface AppDialogProps extends ComponentProps<typeof Dialog> {
    children: ReactNode;
    title: string;
    description?: string;
    trigger?: ReactNode;
}

interface AppDialogProps {
    title: string;
    description?: string;
    trigger?: ReactNode;
    children: ReactNode;
}
export function AppDialog({ title, description, trigger, children, ...props }: AppDialogProps) {
    return (
        <Dialog {...props}>
            {trigger && <DialogTrigger asChild>{trigger}</DialogTrigger>}
            <DialogContent className="sm:max-w-sm">
                <DialogHeader>
                    <DialogTitle>{title}</DialogTitle>
                    {description && <DialogDescription>{description}</DialogDescription>}
                </DialogHeader>
                {children}
            </DialogContent>
        </Dialog>
    );
}
