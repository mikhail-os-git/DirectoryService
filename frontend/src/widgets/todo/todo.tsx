import TasksList from "@/shared/components/tasks-list/tasks-list";
import TextForm from "@/shared/components/text-form/text-form";
import useTodos from "@/features/todos/model/use-todos";

export default function Todo() {
    const { tasks, addItem, removeItem, toggleItem } = useTodos();

    return (
        <div className="flex flex-col gap-4 max-w-96">
            <TextForm
                className="w-full"
                placeholder="please input task"
                submitText="Add"
                maxLength={100}
                resetOnSubmit
                onSubmit={(text) => addItem(text)}
            />

            <TasksList tasks={tasks} delete={removeItem} toggle={toggleItem} />
        </div>
    );
}
