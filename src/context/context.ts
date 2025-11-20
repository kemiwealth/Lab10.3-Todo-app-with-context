
import { createContext } from "react";
import type { FilterContextType, ThemeContextType, TodoContextType } from "../types/types";

export const TodoContext = createContext<TodoContextType>({
    todos: [],
    addTodo: text => console.log(text),
    toggleTodo: id => console.log(`Created a new task with id ${id}`),
    deleteTodo: id => console.log(`Removed a task with id ${id}`),
    editTodo: id => console.log(`Edited a task with id ${id}`),
    clearCompleted: () => console.log('Removed all the completed todos.')
})

export const FilterContext = createContext<FilterContextType>({
    filterValue: 'all',
    setFilter: filter => console.log(`${filter} was set.`)
})

export const ThemeContext = createContext<ThemeContextType>({
    theme: 'light',
    toggleTheme: () => console.log('Changed the theme!')
})