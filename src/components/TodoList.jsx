import TodoItem from "./TodoItem";
import { useEffect, useState } from "react";
import Typography from "./global/Typography";
import { LoaderPinwheel } from "lucide-react";
function TodoList() {
  const [todoData, setTodoData] = useState([]);
  const [isLoading, setIsLoading] = useState(true);
  const [isError, setIsError] = useState(false);
  const [error, setError] = useState("");
  const loadingText = "Loading...";
  useEffect(() => {
    function getData() {
      fetch("https://jsonplaceholder.typicode.com/todos")
        .then((response) => response.json())
        .then((data) => {
          setTodoData(data);
          setIsLoading(false);
        })
        .catch((error) => {
          setIsError(true);
          setError(error.message);
          setIsLoading(false);
        });
    }
    getData();
  }, []);

  return (
    <div className="flex justify-center items-center flex-col ">
      <Typography size="5xl" className="mt-15">
        Todo List
      </Typography>
      {isError ? (
        <Typography size="2xl">{error}</Typography>
      ) : isLoading ? (
        <div className="flex items-center gap-2 mt-50">
          <LoaderPinwheel size={40} color="white" className="animate-spin " />
          <Typography size="5xl">{loadingText}</Typography>
        </div>
      ) : (
        <ul className=" divide-y-4 divide-white my-12.5 w-240 border-6 border-white rounded-[10px]">
          {todoData.map((todo) => (
            <TodoItem key={todo.id} todo={todo} />
          ))}
        </ul>
      )}
    </div>
  );
}
export default TodoList;
