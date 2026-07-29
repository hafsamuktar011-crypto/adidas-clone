import React, { Children, createContext ,useEffect, useState } from "react";
import Home from "../pages/Home";


//create context to share data
export const PlanetContext=createContext()


const URL="https://swapi.info/api/planets"

//
export function PlanetProvider({children}){
   const [planetData,setplanetData]=useState([]) //put data once it fetched

    useEffect(()=>{
        async function getData() {
            const response=await fetch(URL)
            const data=await response.json()
            setplanetData(data)

        }
        getData()


        
        
    },[])
    
    
    return (<PlanetContext.Provider value={{planetData,setplanetData}}>
             {children}
    </PlanetContext.Provider>)
    
}