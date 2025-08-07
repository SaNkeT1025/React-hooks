import React, { useRef } from 'react'

const UseRefDom = () => {
  const inputRef1 = useRef<HTMLInputElement>(null);
  const inputRef2 = useRef<HTMLInputElement>(null);

  const handleFocus = () => {
    inputRef2.current?.focus(); // focus input field directly
  };

  return (
    <div>
      <input ref={inputRef1} type="text" placeholder="First" />
      <input ref={inputRef2} type="text" placeholder="Second" />
      <button onClick={handleFocus}>Focus Input</button>
    </div>
  );
}

export default UseRefDom
