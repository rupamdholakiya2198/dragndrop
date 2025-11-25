import { useState, useRef } from "react";
import "./App.css";

export default function App() {
  const [digits, setDigits] = useState([0, 1, 2, 3, 4, 5, 6, 7, 8, 9]);
  const dragIndex = useRef(null);
  const overIndex = useRef(null);

  const handleDragStart = (index) => {
    dragIndex.current = index;
  };

  const handleDragEnter = (index) => {
    overIndex.current = index;
  };

  const handleDrop = () => {
    const start = dragIndex.current;
    const end = overIndex.current;

    if (start === null || end === null) return;

    const updated = [...digits];
    const draggedItem = updated[start];

    // Remove original position
    updated.splice(start, 1);

    // Insert at new position (SHIFT, NOT SWAP)
    updated.splice(end, 0, draggedItem);

    setDigits(updated);

    dragIndex.current = null;
    overIndex.current = null;
  };

  return (
    <div className="wrapper">
      <div className="card">
        <h2>Drag &amp; Drop Digits</h2>

        
        <p className="subtitle">Drag the boxes to reorder the digits 0–9.</p>

        <div className="grid">
          {digits.map((digit, index) => (
            <div
              key={digit}
              className={`box ${
                dragIndex.current === index ? "dragging" : ""
              } ${
                overIndex.current === index && dragIndex.current !== null
                  ? "over"
                  : ""
              }`}
              draggable
              onDragStart={() => handleDragStart(index)}
              onDragEnter={() => handleDragEnter(index)}
              onDragEnd={handleDrop}
            >
              {digit}
            </div>
          ))}
        </div>

        
        <p className="tip">
          Tip: Try reordering to make <strong>0123456789</strong> or reverse it!
        </p>
      </div>
    </div>
  );
}
