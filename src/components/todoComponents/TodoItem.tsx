

import { useContext, useRef, useState, useEffect } from "react";
import { ThemeContext, TodoContext } from "../../context/context";
import type { TodoType } from "../../types/types";

interface TodoItemProps {
  todo: TodoType;
}

function TodoItem({ todo }: TodoItemProps) {
  const [editing, setEditing] = useState(false);
  const [newText, setNewText] = useState<string>(todo.text);
  const { toggleTodo, editTodo, deleteTodo } = useContext(TodoContext);
  const {theme} = useContext(ThemeContext)

  const inputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    if (inputRef.current) {
      inputRef.current.focus();
    }
  }, [editing]);

  return (
    <div>
      {!editing ? (
        <div className="flex py-3 justify-between">
          <div>
            <button
              onClick={() => {
                toggleTodo(todo.id);
              }}
            >
              {todo.completed ? "✅" : "🔵"}
            </button>
            {!todo.completed ? <p className='inline ml-3'>{todo.text}</p> : <p className='inline ml-3 text-gray-600 line-through'>{todo.text}</p>}
            
          </div>
          <div>
            <button
            className='mx-3'
              onClick={() => {
                setEditing(true);
              }}
            >
              ✏️
            </button>
            <button onClick={() => deleteTodo(todo.id)}>🗑️</button>
          </div>
        </div>
      ) : (
        <div className='flex justify-between'>
          <input
            className='p-1 border rounded-lg my-2 w-xl mx-2'
            ref={inputRef}
            id={String(-todo.id)}
            type="text"
            value={newText}
            onChange={(event) => setNewText(event.target.value)}
          />
          <button
          className={'border my-2 px-3 rounded-lg hover:cursor-pointer ' + (theme==='light' ? 'bg-blue-300 hover:bg-blue-400' : 'bg-blue-800 hover:bg-blue-600')}
            onClick={() => {
              editTodo(todo.id, newText);
              setEditing(false);
            }}
          >
            Save
          </button>
        </div>
      )}
      <hr />
    </div>
  );
}

export default TodoItem;