import React, { useEffect, useRef, useState } from 'react'

const UseRef = () => {
  const [count, setCount] = useState(0);
  const prevCountRef = useRef<number>(0);

  useEffect(() => {
    prevCountRef.current = count;
  }, [count]);

  return (
    <div>
      <h2>Current: {count}</h2>
      <h3>Previous: {prevCountRef.current}</h3>
      <button onClick={() => setCount((c) => c + 1)}>Increment</button>
    </div>
  );
}

export default UseRef
