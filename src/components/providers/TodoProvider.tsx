

import { useEffect, useState } from "react";
import { TodoContext } from "../../context/context";
import type { ProvidersType, TodoType } from "../../types/types";

function TodoProvider({ children }: ProvidersType) {
  const [todos, setTodos] = useState<TodoType[]>(() => {
    return JSON.parse(localStorage.getItem('todos') ?? '[]')
  });

  useEffect(() => {
    localStorage.setItem('todos', JSON.stringify(todos))
  }, [todos])

  const addTodo = (text: string) => {
    setTodos((prev) => {
      const newTodo = {
        id: prev.length ? prev[prev.length - 1].id + 1 : 0,
        text: text,
        completed: false,
      };

      return [...prev, newTodo];
    });
  };

  const toggleTodo = (id: number) => {
    setTodos((prev) =>
      prev.map((todo) => {
        if (todo.id === id) {
          const newTodo = { ...todo };
          newTodo.completed = newTodo.completed ? false : true;
          return newTodo;
        }
        return todo;
      })
    );
  };

  const deleteTodo = (id: number) => {
    setTodos((prev) => prev.filter((todo) => todo.id !== id));
  };

  const editTodo = (id: number, newText: string) => {
    setTodos((prev) => 
        prev.map(todo => {
            if (todo.id === id) {
                return {...todo, text: newText}
            }
            return todo
        })
    );
  };

  const clearCompleted = () => {
    setTodos(prev => 
        prev.filter(todo => !todo.completed)
    )
  }

  return (
    <TodoContext.Provider value={{ todos, addTodo, toggleTodo, deleteTodo, editTodo, clearCompleted }}>
      {children}
    </TodoContext.Provider>
  );
}

export default TodoProvider;