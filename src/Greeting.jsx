import React, { useState } from "react";

function Greeting() {
  const [name, setName] = useState("");

  return (
    <div>
      <h2>Задание 1: Приветствие</h2>
      <input
        type="text"
        placeholder="Введите ваше имя"
        value={name}
        onChange={(e) => setName(e.target.value)}
      />
      <p>Привет, {name || "странник"}!</p>
    </div>
  );
}

export default Greeting;
