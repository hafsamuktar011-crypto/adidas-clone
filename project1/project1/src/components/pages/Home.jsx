import React, { useContext } from 'react'
import { PlanetContext } from '../context/PlanetContext';

function Home() {

const { planetData } = useContext(PlanetContext);

  return (
    
  <div className="planet-view-board">
  {planetData.map((planet) => (
    <div key={planet.name}>
      <h3>{planet.name}</h3>
      <p>Rotation: {planet.rotation_period}</p>
      <p>Diameter: {planet.diameter}</p>
      <p>Surface Water: {planet.surface_water}</p>


    </div>
  ))}
</div>
    
  )
}

export default Home
