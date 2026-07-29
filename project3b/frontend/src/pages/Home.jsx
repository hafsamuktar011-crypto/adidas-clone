import React from 'react'
import {useNavigate} from "react-router-dom"
import Form from '../components/Form'

function Home() {
const navigate=useNavigate()
  return (
   
    <div className='flex justify-center items-center flex-col  h-screen '>
      <button onClick={()=>navigate("/form")} 
      className='text-bold hover:bg-sky-200 p-3 gap-x-4 max-w-max border  bg-[#bada55] rounded-3xl text-white'>click here</button>
      <small className='text-blue-400'>destination to your favorite place</small>
    </div>
  )
}

export default Home
