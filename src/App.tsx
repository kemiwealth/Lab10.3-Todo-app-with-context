import { useContext } from "react";
import FilterButtons from "./components/FilterComponents/FilterButtons";
import ThemeToggleButton from "./components/themeComponents/ThemeComponents";
import TodoInput from "./components/todoComponents/TodoInput";
import TodoList from "./components/todoComponents/TodosList";
import { ThemeContext } from "./context/context";



function App () {
    const {theme} = useContext(ThemeContext)
    
    return (
        <div className={'m-3 min-h-screen ' + (theme==='dark' ? 'text-gray-300 bg-gray-800' : 'text-gray-800')}>
            <div className='relative'>
                <h1 className='text-3xl font-bold text-center'>Todo App with Context</h1>
            <ThemeToggleButton />
            </div>
            
            <TodoInput />
            <FilterButtons />
            <TodoList />
        </div>
    )
}

export default App;