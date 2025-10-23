import { useEffect, useState } from 'react'

import './App.css'

function App() {
  

  const[count,setCount]=useState(0);
  const[times,setTimes]=useState(0);

  useEffect(()=>{
    console.log("Without dependencies array");  //run on every render
  })

  useEffect(()=>{
    console.log("With dependencies  array empty");  //Not run on every render
  },[]);

  useEffect(()=>{
    console.log("With dependencies  array");  //Not run on every render
  },[count]);


  //cleanUp

  
  useEffect(()=>{
    console.log("Component mounting");  //clean up only on mounting
    return()=>console.log("cleanup")
  },[]);
  


  useEffect(()=>{
    console.log("re render");  // clean up on run on every render
    return()=>console.log("cleanup")
  });



  useEffect(()=>{
    console.log("I am state variable");  //state counter clean up
    return()=>console.log("cleanup on every count change not on times")
  },[count]);


  



  return (
    <>
      <div>
        <h3 >Count: {count}</h3>
        <h3 >Times: {times}</h3>
        <button onClick={()=>setCount((value)=>value-1)}>-</button>
        <button onClick={()=>setCount((value)=>value+1)}>+</button>
        <button onClick={()=>setTimes((value)=>value+1)}>t</button>
      </div>
        
    </>
  )
}

export default App
