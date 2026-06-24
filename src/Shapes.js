import React, { useState } from "react";
import Shape from "./Shape";

const initialShapes = [
  { id: 1, type: "circle", x: 50, y: 150 },
  { id: 2, type: "square", x: 150, y: 150 },
  { id: 3, type: "circle", x: 250, y: 150 },
];

export default function Shapes() {
  const [shapes, setShapes] = useState(initialShapes);

  const handleMove = () => {
    const nextShapes = shapes.map((s) => {
      if (s.type === "square") {
        return s;
      }
      return {
        ...s,
        y: s.y + 30,
      };
    });

    setShapes(nextShapes);
  };

  return (
    <div>
      <h2>Shapes</h2>

      {shapes.map((s) => (
        <Shape key={s.id} shape={s} />
      ))}

      <button onClick={handleMove}>Move Circles Down</button>
    </div>
  );
}
