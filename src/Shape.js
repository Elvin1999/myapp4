import React from "react";

export default function Shape({ shape }) {
  return (
    <div
      style={{
        backgroundColor: "purple",
        position: "absolute",
        left: shape.x,
        top: shape.y,
        borderRadius: shape.type == "circle" ? "50%" : "0",
        width: "30px",
        height: "30px",
      }}
    ></div>
  );
}
