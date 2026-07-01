import React from "react";

const StaticChild = React.memo(
 function StaticChild({name}) {

  console.log(
   "Static Child Render"
  );

  return (
   <h2>
    {name}
   </h2>
  );
 }
);

export default StaticChild;