import { useState } from "react";
import Keypad from "./keypad.js";
import "./App1.css";

function App() {
  const [input, setInput] = useState("");

  function handleClick(value) {
    setInput((prev) => prev + value);
  }

  function handleClear() {
    setInput("");
  }

  function handleEqual() {
    try {
      setInput(eval(input).toString());
    } catch {
      setInput("Error");
    }
  }

  return (
    <div className="container">
      <h1>Calculator App</h1>

      <div className="calculator">
        <input type="text" className="output" value={input} readOnly />

        <Keypad
          handleClick={handleClick}
          handleClear={handleClear}
          handleEqual={handleEqual}
        />
      </div>
    </div>
  );
}

export default App;
