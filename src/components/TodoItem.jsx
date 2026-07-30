import { CheckCircle, PenBox, Trash2, Undo2 } from "lucide-react";
import Button from "./global/Button";
import Typography from "./global/Typography";
function TodoItem({ todo }) {
  const isCompleted = todo.completed;

  let completedClass = isCompleted
    ? "bg-emerald-700 hover:bg-emerald-900"
    : "bg-red-700 hover:bg-red-900";

  return (
    <li
      className={`flex justify-between items-center py-7 px-5  ${completedClass}`}
    >
      <Typography
        size="2xl"
        color="black"
        className={`mr-2  ${isCompleted ? "line-through" : ""}`}
      >
        {todo.title}
      </Typography>
      <div className="flex justify-center items-center gap-2">
        <Button size="sm" icon={isCompleted ? <Undo2 /> : <CheckCircle />}>
          {isCompleted ? "Undo" : "Completed"}
        </Button>

        <Button size="sm" icon={<PenBox />}>
          Edit
        </Button>

        <Button size="sm" icon={<Trash2 />}>
          Delete
        </Button>
      </div>
    </li>
  );
}
export default TodoItem;
