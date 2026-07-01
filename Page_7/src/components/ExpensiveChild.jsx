import { useMemo } from "react";

function ExpensiveChild(
 { number }
){

 console.log(
  "Expensive Render"
 );

 const result =
 useMemo(() => {

  let sum = 0;

  for(
   let i=0;
   i<10000000;
   i++
  ){
   sum += i;
  }

  return sum + number;

 }, [number]);

 return (
  <h2>
   Result:
   {result}
  </h2>
 );
}

export default ExpensiveChild;