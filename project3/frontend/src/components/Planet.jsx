import React, { useState,useContext } from 'react'
import { PlanetContext } from '../context/PlanetContext'


function Planet() {

const { planetData, setSelectedPlanet } = useContext(PlanetContext);

  return (
 <div className="w-1/3 p-6 border-r-2">
  {planetData.slice(0,10).map((planet) => (
    <div key={planet.name}>
      <button 
      className='block w-full text-left p-2 hover:bg-gray-200'
      onClick={() => {
                console.log(planet);
          setSelectedPlanet(planet)
        
      }}>
        {planet.name}
      </button>
      
    </div>
  ))}
</div>


  )
}

export default Planet
