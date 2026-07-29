import Card from "./UI/Card"
import Card2 from "./UI/Card2"
import CR7 from './components/img/CR7.jpg'
import Counter from "./UI/Counter"
import UsestateCard from "./UI/UsestateCard"
import Home from "./components/pages/Home"
import { PlanetProvider } from "./components/context/PlanetContext"

function App() {

  return (
    <div>
         {/* <Card/>
         <Card2 initialImg={CR7}
      player="CR7"></Card2>
      
<Counter/>
<UsestateCard></UsestateCard> */}

<PlanetProvider>
  <Home></Home>
</PlanetProvider>

    </div>
  )
}

export default App
