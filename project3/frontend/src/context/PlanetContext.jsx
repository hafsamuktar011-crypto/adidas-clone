import React, { createContext, useEffect, useState } from "react";
import axios from "axios";

// Create context
export const PlanetContext = createContext();

export function PlanetDetailProvider({ children }) {
  const [planetData, setPlanetData] = useState([]);
  const [selectedPlanet, setSelectedPlanet] = useState(null);

  useEffect(() => {
    async function fetchPlanets() {
      try {
        const { data } = await axios.get("https://swapi.info/api/planets");
        setPlanetData(data);
      } catch (error) {
        console.error(error);
      }
    }

    fetchPlanets();
  }, []);

  
  return (
    <PlanetContext.Provider value={{
       planetData,
        setPlanetData,
      setSelectedPlanet,
      selectedPlanet
     }}>
      {children}
    </PlanetContext.Provider>
  );
}

export default PlanetDetailProvider;