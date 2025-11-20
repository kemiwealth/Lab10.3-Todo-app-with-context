import { useContext } from "react";
import { FilterContext, ThemeContext, TodoContext } from "../../context/context";
import TodoItem from "./TodoItem";
import type { TodoType } from "../../types/types";

function TodoList() {
  const { todos, clearCompleted } = useContext(TodoContext);
  const { filterValue } = useContext(FilterContext);
  const {theme} = useContext(ThemeContext)

  let filteredTodos: TodoType[] = [];

  if (filterValue === "all") {
    filteredTodos = [...todos];
  } else if (filterValue === "completed") {
    filteredTodos = todos.filter((todo) => {
      return todo.completed;
    });
  } else if (filterValue === "active") {
    filteredTodos = todos.filter((todo) => {
      return !todo.completed;
    });
  }

  const completed = todos.filter((todo) => todo.completed);

  return (
    <div>
      {todos.length ? (
        <div className="border shadow-xl p-2 mx-20">
          {filteredTodos.length === 0 ? (
            <p className="text-center text-gray-500">No {filterValue} todos.</p>
          ) : (
            filteredTodos.map((todo) => <TodoItem key={todo.id} todo={todo} />)
          )}
          <div className="flex justify-between">
            <p className='inline'><span className={theme==='light' ?"font-semibold text-gray-800" : "font-semibold text-white"}>
              {todos.length - completed.length}
            </span>
            <span className={theme==='light' ? "text-gray-600" : "text-gray-400"}> items left</span></p>
            
            {completed.length > 0 && (
              <button
              className={theme==='light' ? 'text-blue-600 hover:cursor-pointer hover:text-blue-800' : 'text-blue-400 hover:cursor-pointer hover:text-blue-200'}
               onClick={clearCompleted}>
                Clear Completed {completed.length}
              </button>
            )}
          </div>
        </div>
      ) : (
        <p className="text-center text-gray-500">
          No todos yet! Add one above.
        </p>
      )}
    </div>
  );
}

export default TodoList;