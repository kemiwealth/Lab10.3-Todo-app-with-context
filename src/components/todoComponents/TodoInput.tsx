

import { useContext, useState } from "react";
import { ThemeContext, TodoContext } from "../../context/context";

function TodoInput () {
    const [inputValue, setInputValue] = useState('')
    const {addTodo} = useContext(TodoContext)
    const {theme} = useContext(ThemeContext)

    return (
        <div className='my-3 w-[510px] mx-auto flex'>
            <input className='border border-2 rounded-lg p-1 px-3 w-100 placeholder-gray-500' type="text" placeholder="What needs to be done?" value={inputValue} onChange={(event) => {setInputValue(event.target.value)}}/>
            <button className={'p-1 mx-3 rounded-lg hover:cursor-pointer' + (theme==='light' ? ' bg-blue-300 hover:bg-blue-400' : ' bg-blue-800 hover:bg-blue-600')} onClick={() => {
                addTodo(inputValue)
                setInputValue('')
                }}>Add Todo</button>
        </div>
        
    )
}

export default TodoInput