import React, { useState } from "react";
import styles from "../styles/Calculator.module.css";

const Calculator = () => {
  const [display, setDisplay] = useState("0");
  const [firstOperand, setFirstOperand] = useState(null);
  const [operator, setOperator] = useState(null);
  const [isResult, setIsResult] = useState(false);

  const digits = [7, 8, 9, 4, 5, 6, 1, 2, 3, 0];

  const handleDigit = (digit) => {
    if (isResult) {
      setDisplay(String(digit));
      setIsResult(false);
    } else {
      setDisplay(display === "0" ? String(digit) : display + digit);
    }
  };

  const handleOperator = (op) => {
    if (firstOperand === null) {
      setFirstOperand(parseInt(display));
    } else {
      const result = calculate();
      setFirstOperand(result);
      setDisplay(String(result));
    }
    setOperator(op);
    setIsResult(false);
    setDisplay("0");
  };

  const calculate = () => {
    const secondOperand = parseInt(display);
    switch (operator) {
      case "+":
        return firstOperand + secondOperand;
      case "-":
        return firstOperand - secondOperand;
      default:
        return secondOperand;
    }
  };

  const handleEquals = () => {
    if (operator && firstOperand !== null) {
      const result = calculate();
      setDisplay(String(result));
      setFirstOperand(null);
      setOperator(null);
      setIsResult(true);
    }
  };

  const handleClear = () => {
    setDisplay("0");
    setFirstOperand(null);
    setOperator(null);
    setIsResult(false);
  };

  return (
    <div className={styles.calculator}>
      <div className={`${styles.display} ${isResult ? styles.result : ""}`}>
        {display}
      </div>

      <div className={styles.buttons}>
        {digits.map((digit) => (
          <button
            key={digit}
            className={styles.button}
            onClick={() => handleDigit(digit)}
          >
            {digit}
          </button>
        ))}

        <button
          className={`${styles.button} ${styles.operator}`}
          onClick={() => handleOperator("+")}
        >
          +
        </button>
        <button
          className={`${styles.button} ${styles.operator}`}
          onClick={() => handleOperator("-")}
        >
          -
        </button>
        <button
          className={`${styles.button} ${styles.equals}`}
          onClick={handleEquals}
        >
          =
        </button>
        <button
          className={`${styles.button} ${styles.clear}`}
          onClick={handleClear}
        >
          C
        </button>
      </div>
    </div>
  );
};

export default Calculator;
