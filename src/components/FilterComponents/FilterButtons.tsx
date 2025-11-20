


import { useContext } from "react";
import { FilterContext, ThemeContext } from "../../context/context";

function FilterButtons() {
  const { filterValue, setFilter } = useContext(FilterContext);
  const { theme } = useContext(ThemeContext);

  return (
    <div className="flex justify-center gap-10 mb-3">
      <button
        className={
          "border p-1 px-3 rounded-lg hover:cursor-pointer " +
          (filterValue === "all" ? "bg-green-300" : "bg-gray-300") + (theme==='dark' ? ' text-gray-800': '')
        }
        onClick={() => setFilter("all")}
      >
        All
      </button>
      <button
        className={
          "border p-1 px-3 rounded-lg hover:cursor-pointer " +
          (filterValue === "active" ? "bg-green-300" : "bg-gray-300") + (theme==='dark' ? ' text-gray-800': '')
        }
        onClick={() => setFilter("active")}
      >
        Active
      </button>
      <button
        className={
          "border p-1 px-3 rounded-lg hover:cursor-pointer " +
          (filterValue === "completed" ? "bg-green-300" : "bg-gray-300") + (theme==='dark' ? ' text-gray-800': '')
        }
        onClick={() => setFilter("completed")}
      >
        Completed
      </button>
    </div>
  );
}

export default FilterButtons;