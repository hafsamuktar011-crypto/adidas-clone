import Planet from "./components/Planet";
import PlanetHomePage from "./pages/PlanetHomePage";
import PlanetDetailProvider from "./context/PlanetContext";
import bg from "./assets/Images/galaxy-night-sky-tree.webp"

function App() {
  return (
            <PlanetDetailProvider>
  <div className="min-h-screen "
  style={{background:`url(${bg})`,
          backgroundSize:"cover",
          backgroundRepeat: "no-repeat",
          backgroundPosition: "center",}}>

        <div className='flex justify-center items-center flex-col  bg-black/20 p-6'>
          <h1 className="text-4xl font-bold text-white">PLANET EXPLORER</h1>
          <p className="text-white">Explore the world beyonds our own</p>
        </div>
        
        <div className="flex">
          <Planet></Planet>
           <PlanetHomePage/>
        </div>
</div>
        </PlanetDetailProvider>

  
  );
}

export default App;