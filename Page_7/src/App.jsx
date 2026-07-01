import { useState,useEffect }
from "react";

import StaticChild
from "./components/StaticChild";

import ExpensiveChild
from "./components/ExpensiveChild";

function App(){

 const [time,setTime] =
 useState(0);

 useEffect(()=>{

  const interval =
  setInterval(()=>{

   setTime(
    prev => prev + 1
   );

  },1000);

  return ()=>{
   clearInterval(
    interval
   );
  };

 },[]);

 return(

  <div>

   <h1>
    Time:
    {time}
   </h1>

   <StaticChild
    name="Sindhu"
   />

   <ExpensiveChild
    number={10}
   />

  </div>

 );

}

export default App;