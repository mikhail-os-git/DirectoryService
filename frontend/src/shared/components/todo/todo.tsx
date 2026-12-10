import useTodos from "@/shared/lib/hooks/use-todos";
import TextForm from "../text-form/text-form";
import TasksList from "../tasks-list/tasks-list";


export default function Todo() {

  const{tasks, addItem, removeItem, toggleItem} = useTodos();



  return (
      <div className="flex flex-col gap-4 max-w-96">
      <TextForm
        className="w-full"
        placeholder="please input task"
        submitText="Add"
        maxLength={100}
        resetOnSubmit
        onSubmit={(text) =>addItem(text)}
      />

      <TasksList tasks={tasks} delete={removeItem} toggle={toggleItem}/>
    </div>
  )
}