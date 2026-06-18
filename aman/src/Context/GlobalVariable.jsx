import { createContext } from "react";

export const GlobalContext = createContext()

export const GlobalProvider =({Children})=>{
    const land = "10 acres"
    return(
        <GlobalContext.Provider value={{land}}>
        {Children}
        </GlobalContext.Provider>
    )
}