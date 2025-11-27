import React, { useState } from "react";

function ColorBox() {
  const [color, setColor] = useState("lightgray");

  return (
    <div>
      <h2>Задание 4: Цветной блок</h2>
      <div
        style={{
          width: "200px",
          height: "100px",
          backgroundColor: color,
          border: "1px solid #000",
          marginBottom: "10px",
        }}
      />
      <button onClick={() => setColor("red")}>Красный</button>
      <button onClick={() => setColor("blue")}>Синий</button>
      <button onClick={() => setColor("green")}>Зелёный</button>
    </div>
  );
}

export default ColorBox;
