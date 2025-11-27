import { useState } from "react";

function Cpp() {
  // count state incre decre reset
  const [count ,xyz] = useState(0);
  const increment = () => {
    xyz(count +1);
  };
    const decrement = () => {
    setCount(count -1);
  };
    const reset = () => {
    setCount(0);
  };


  return (
    <div>
    <div className="app">
      <h1 style={{
        fontSize : "1rem"
      }}>Counter</h1></div>
      {count}
      <div><button onClick={increment}>Increment</button>
      <button onClick={decrement}>Decrement</button>
      <button onClick={reset}>Reset</button>
    </div>
    </div>
  )


}

export default Cpp;