import TodoItem from "./TodoItem";
import { useEffect, useState } from "react";

function TodoList() {
  const [todoData, setTodoData] = useState([]);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    function getData() {
      fetch("https://jsonplaceholder.typicode.com/todos")
        .then((response) => response.json())
        .then((data) => {
          setTodoData(data);
        })
        .catch((error) => {
          console.log(error);
        });
      setIsLoading(false);
    }
    getData();
  }, []);

  return (
    <div className="flex justify-center items-center flex-col ">
      <span className="text-white text-5xl mt-15">Todo List</span>
      {isLoading ? (
        "Loading..."
      ) : (
        <ul className=" divide-y-4 divide-white my-[50px] w-[60rem] border-6 border-white rounded-[10px]">
          {todoData.map((todo) => (
            <TodoItem key={todo.id} todo={todo} />
          ))}
        </ul>
      )}
    </div>
  );
}
export default TodoList;
