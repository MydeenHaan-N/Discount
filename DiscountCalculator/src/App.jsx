import { useState } from 'react'
import './App.css'
function App() {
  const [val, setVal] = useState(1000)

  return (
    <>
     <button onClick={()=>{setVal(val-val*0.1)}}>Discount</button>
     <h1>After Discount  {val}</h1>
    </>
  )
}

export default App
