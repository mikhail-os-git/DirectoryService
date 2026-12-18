"use client";

import { ITaskItem } from "@/features/todos/model/use-todos";
import React from "react";
import TaskItem, { EmptyTaskItem } from "../task-item/task-item";

export interface TasksListProps extends React.ComponentProps<"ul"> {
    tasks: ITaskItem[];
    delete: (id: string) => void;
    toggle: (id: string) => void;
}

export default function TasksList(props: TasksListProps) {
    return (
        <div className="flex flex-col gap-4">
            {props.tasks.length === 0 ? (
                <EmptyTaskItem text="No tasks exist 🎯" />
            ) : (
                <ul className="flex flex-col gap-2">
                    {props.tasks.map((task) => (
                        <TaskItem
                            key={task.id}
                            task={task}
                            delete={props.delete}
                            toggle={props.toggle}
                        />
                    ))}
                </ul>
            )}
        </div>
    );
}
