import { useMemo } from "react";
import TaskItem from "./TaskItem";

function TaskList({ tasks, updateTask, deleteTask }) {
  const renderedTasks = useMemo(
    () =>
      tasks.map((task) => (
        <TaskItem
          key={task.id}
          task={task}
          updateTask={updateTask}
          deleteTask={deleteTask}
        />
      )),
    [tasks, updateTask, deleteTask]
  );

  return <div>{renderedTasks}</div>;
}

export default TaskList;