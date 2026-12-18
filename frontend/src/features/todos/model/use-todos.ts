import { useState } from "react";

export interface ITaskItem {
    id: string;
    text: string;
    done: boolean;
}

const initialItems: ITaskItem[] = [
    { id: "75f233f9-3914-430e-95c1-8f47b7ba70d4", text: "Everything went perfectly!", done: false },
    { id: "f7b03e33-fbc4-4f97-9a66-bf8db7abc477", text: "Some information for you.", done: true },
    { id: "985d14fb-842c-409b-8719-fce515e7fb18", text: "Proceed with caution.", done: false },
    { id: "b2ce6b6d-b9d9-4866-8015-34ba1dd3ba5e", text: "An issue occurred.", done: false },
    { id: "51fb956e-3c88-4647-aab1-8c3943f55b8c", text: "A notification for you.", done: true },
];

export default function useTodos() {
    const [tasks, setTasks] = useState<ITaskItem[]>(initialItems);

    const addItem = (text: string) => {
        if (text.trim() === "") return;
        const id: string = crypto.randomUUID();
        const item: ITaskItem = {
            id,
            text,
            done: false,
        };
        setTasks((prev) => [...prev, item]);
    };

    const removeItem = (id: string) => {
        setTasks((prev) => [...prev.filter((item) => item.id !== id)]);
    };

    const toggleItem = (id: string) => {
        setTasks([
            ...tasks.map((item) => {
                if (item.id == id) {
                    item.done = !item.done;
                }
                return item;
            }),
        ]);
    };

    return { tasks, addItem, removeItem, toggleItem };
}
