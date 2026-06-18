import { Children, createContext } from "react";

export const ThemeContext = createContext();

export const ThemeProvider = ({Children})=>{
    const[theme,setTheme]= useStste("light")

    const toggleTheme = ()=>{
        setTheme(theme === "light"?"dark":"light")
    };
    return(
        <ThemeContext.Provider value={{theme,setTheme,toggleTheme}}>
            {Children}
        </ThemeContext.Provider>
    );
};