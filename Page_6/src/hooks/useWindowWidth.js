import { useState, useEffect } from "react";

function useWindowWidth() {

  const [width, setWidth] = useState(
    window.innerWidth
  );

  useEffect(() => {

    //resize function
    

    const handleResize = () => {
      setWidth(window.innerWidth);
    };
//add event listener
    window.addEventListener(
      "resize",
      handleResize
    );
//cleanup 
    return () => {
      window.removeEventListener(
        "resize",
        handleResize
      );
    };

  }, []);

  return width;
}

export default useWindowWidth;