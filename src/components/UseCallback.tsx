import React, { useState, useCallback } from "react";
import MemonizedChild from "./MemonizedChild";

const UseCallback = React.memo(() => {

  const [count, setCount] = useState(0);

  const handleChildClick = useCallback(() => {
    console.log("Child button clicked!");
  }, []); // No dependencies = stays stable

  // const handleChildClick = () => {
  //   console.log("Child button clicked!");
  // }

  return (
    <div>
      <h2>Parent Count: {count}</h2>
      <button onClick={() => setCount((prev) => prev + 1)}>Increment</button>
      <MemonizedChild onClick={handleChildClick} />
    </div>
  );



})

export default UseCallback
