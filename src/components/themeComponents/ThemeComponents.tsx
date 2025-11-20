

import { useContext } from "react";
import { ThemeContext } from "../../context/context";

function ThemeToggleButton() {
  const { theme, toggleTheme } = useContext(ThemeContext);

  return (
    <div className='absolute top-0 right-0'>
      {theme === "light" ? (
        <button className='p-2 bg-gray-800' onClick={toggleTheme}>🌛</button>
      ) : (
        <button className='p-2 bg-gray-200' onClick={toggleTheme}>🌞</button>
      )}
    </div>
  );
}

export default ThemeToggleButton;