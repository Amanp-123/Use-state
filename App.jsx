import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'

function App() {
  

  const fruit=["Apple","banana","Mango","Orange"]

  const [index,setFruits]=useState(0);

  const handlefruit=()=>{

    const nextindex=(index+1)%fruit.length;

    setFruits(nextindex)
  }

  return (
    <>
   <div>
      <h2>We have to change the fruits name</h2>
     <h1>{fruit[index]}</h1>
      <button onClick={handlefruit}>Change fruits</button>
    


   </div>
    </>
  )
}

export default App
