import React, { useState } from "react";

function Counter() {
  const [count, setCount] = useState(0);

  const increment = () => setCount((prev) => prev + 1);
  const decrement = () => setCount((prev) => prev - 1);
  const reset = () => setCount(0);

  return (
    <div>
      <h2>Задание 2: Счётчик</h2>
      <p>Значение: {count}</p>
      <button onClick={increment}>+</button>
      <button onClick={decrement} disabled={count === 0}>
        -
      </button>
      <button onClick={reset}>Сброс</button>
    </div>
  );
}

export default Counter;
