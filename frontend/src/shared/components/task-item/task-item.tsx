"use client";

import { ITaskItem } from "@/features/todos/model/use-todos";
import { Button } from "@/shared/ui/button";
import { Checkbox } from "@/shared/ui/checkbox";
import { Trash2 } from "lucide-react";

interface TaskItemProps extends React.ComponentProps<"li"> {
    task: ITaskItem;
    toggle: (id: string) => void;
    delete: (id: string) => void;
}

export default function TaskItem({ task, ...props }: TaskItemProps) {
    return (
        <li className="flex items-center gap-3 rounded-md border p-3">
            <Checkbox
                className="cursor-pointer"
                checked={task.done}
                onCheckedChange={() => props.toggle(task.id)}
            />
            <span className={task.done ? "flex-1 text-muted-foreground line-through" : "flex-1"}>
                {task.text}
            </span>
            <Button variant="ghost" size="icon" onClick={() => props.delete(task.id)}>
                <Trash2 />
            </Button>
        </li>
    );
}

export function EmptyTaskItem({
    text,
}: Omit<TaskItemProps, "task" | "toggle" | "delete"> & { text: string }) {
    return (
        <li className="flex items-center gap-3 rounded-md border p-3 text-muted-foreground">
            {text}
        </li>
    );
}
