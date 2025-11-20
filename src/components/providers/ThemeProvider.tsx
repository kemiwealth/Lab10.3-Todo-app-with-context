

import { useEffect, useState} from "react"
import type { Theme } from "../../types/types"
import { ThemeContext } from "../../context/context"

interface ThemeProviderType {
    children: React.ReactNode
}

function ThemeProvider({children}: ThemeProviderType) {
    const [theme, setTheme] = useState<Theme>(() => {
        const storageTheme = localStorage.getItem('theme')
        if (!storageTheme) {
            return 'light'
        } else if (storageTheme==='dark') {
            return 'dark'
        } else {
            return 'light'
        }
    })

    useEffect(() => {
        localStorage.setItem('theme', theme)
    }, [theme])

    const toggleTheme = () => {
        setTheme(prev => prev==='light' ? 'dark': 'light')
    }

    return (
        <ThemeContext.Provider value={{theme, toggleTheme}}>
            {children}
        </ThemeContext.Provider>
    )
}

export default ThemeProvider