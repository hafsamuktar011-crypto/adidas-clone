import { useContext } from "react";
import { PlanetContext } from "../context/PlanetContext";

function PlanetHomePage() {
  //read the selected planet from context
  const { selectedPlanet } = useContext(PlanetContext);
  const planetImages = import.meta.glob("../assets/Images/*.{webp,jpg,jpeg}", {
  eager: true,
  import: "default",
});

  if (!selectedPlanet) {
    return <h2 className="text-white">select planet</h2>;
  }


const image=planetImages[`../assets/Images/${selectedPlanet.name}.webp`] ||
            planetImages[`../assets/Images/${selectedPlanet.name}.jpg`] ||
            planetImages[`../assets/Images/${selectedPlanet.name}.jpeg`] 

  return (
    <div >
    <div className="aside">
      <img src={image} 
      alt={selectedPlanet.name}
    className="w-[500] rounded p-8"
    />

      <h1 className="text-3xl font-bold flex justify-center text-white">
        {selectedPlanet.name}</h1>

     <div className=" flex flex-col justify-center items-center text-white">
      <p>Climate: {selectedPlanet.climate}</p>

      <p>Population: {selectedPlanet.population}</p>

      <p>Terrain: {selectedPlanet.terrain}</p>
      </div>
    </div>
    <div className="main ">

    </div>
  </div>
  );
}

export default PlanetHomePage;