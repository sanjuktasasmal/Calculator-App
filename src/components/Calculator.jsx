import React, { useState } from "react";
import "./Calculator.css";

const Calculator = () => {
  const [input, setInput] = useState("");

  const handleClick = (value) => {
    if (value === "=") {
      try {
        setInput(eval(input).toString());
      } catch {
        setInput("Error");
      }
    } else if (value === "C") {
      setInput("");
    } else {
      setInput(input + value);
    }
  };

  const buttons = [
    "7","8","9","/",
    "4","5","6","*",
    "1","2","3","-",
    "0",".","=","+"
  ];

  return (
    <div className="container">
      <div className="calculator">
        <h2>React Calculator</h2>
        <input type="text" value={input} readOnly className="display" />

        <div className="buttons">
          {buttons.map((btn, i) => (
            <button key={i} onClick={() => handleClick(btn)}>
              {btn}
            </button>
          ))}
          <button className="clear" onClick={() => handleClick("C")}>
            C
          </button>
        </div>
      </div>
    </div>
  );
};

export default Calculator;
