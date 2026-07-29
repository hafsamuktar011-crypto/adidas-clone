
import {BrowserRouter,Route,Routes} from 'react-router-dom'

import Home from "./pages/Home"
import Form from "./components/Form"

function App() {

  return (
    <div className='bg-[#16171d] h-screen'>
  <BrowserRouter>
  <Routes>
    <Route element={<Home></Home>} path="/"></Route>
    <Route element={<Form></Form>} path="/form"></Route>
  </Routes>
  
  </BrowserRouter>
   </div>
  )
}

export default App
