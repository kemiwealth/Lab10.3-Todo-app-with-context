

import { useState } from "react";
import { FilterContext } from "../../context/context";
import type { FilterType } from "../../types/types";

interface FilterProviderType {
    children: React.ReactNode;
}

function FilterProvider ({children}: FilterProviderType) {
    const [filterValue, setFilterValue] = useState<FilterType>('all')  

    const setFilter = (filter: FilterType) => {
        setFilterValue(filter)
    }

    return (
        <FilterContext.Provider value={{filterValue, setFilter}}>
            {children}
        </FilterContext.Provider>
    )
}

export default FilterProvider;