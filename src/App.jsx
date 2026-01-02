import { useState } from "react";

export default function App() {
  // 1) state banayi: count, and function setCount
  const [count, setCount] = useState(0);

  // 2) increment function
  const increment = () => {
    setCount(count + 1);
  };

  // 3) decrement function
  const decrement = () => {
    setCount(count - 1);
  };

  return (
    <div style={{ padding: "30px", fontFamily: "Arial" }}>
      <h1>Counter App</h1>

      <h2>Count: {count}</h2>

      <button onClick={increment} style={{ marginRight: "10px" }}>
        + Increment
      </button>

      <button onClick={decrement}>
        - Decrement
      </button>
    </div>
  );
}
