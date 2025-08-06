import React, { useState } from "react";
import styles from "../styles/Calculator.module.css";

const Calculator = () => {
  const [operand1, setOperand1] = useState("");
  const [operator, setOperator] = useState("");
  const [operand2, setOperand2] = useState("");
  const [isResult, setIsResult] = useState(false);

  const allButtons = [
    "7",
    "8",
    "9",
    "4",
    "5",
    "6",
    "1",
    "2",
    "3",
    "0",
    "+",
    "-",
    "=",
    "C",
  ];

  const handleButtonClick = (value) => {
    if (value === "C") {
      setOperand1("");
      setOperator("");
      setOperand2("");
      setIsResult(false);
      return;
    }

    if (value === "+" || value === "-") {
      if (operand1 && !operand2) {
        setOperator(value);
        setIsResult(false);
      }
      return;
    }

    if (value === "=") {
      if (operand1 && operator && operand2) {
        const num1 = parseInt(operand1);
        const num2 = parseInt(operand2);
        let result = 0;

        switch (operator) {
          case "+":
            result = num1 + num2;
            break;
          case "-":
            result = num1 - num2;
            break;
          default:
            break;
        }

        setOperand1(String(result));
        setOperator("");
        setOperand2("");
        setIsResult(true);
      }
      return;
    }

    if (!operator) {
      setOperand1((prev) => (prev === "0" ? value : prev + value));
    } else {
      setOperand2((prev) => (prev === "0" ? value : prev + value));
    }
  };

  const displayValue = operand1 + operator + operand2 || "0";

  return (
    <div className={styles.calculator}>
      <div className={`${styles.display} ${isResult ? styles.result : ""}`}>
        {displayValue}
      </div>

      <div className={styles.buttons}>
        {allButtons.map((btn) => (
          <button
            key={btn}
            className={`${styles.button} ${
              btn === "+" || btn === "-"
                ? styles.operator
                : btn === "="
                ? styles.equals
                : btn === "C"
                ? styles.clear
                : ""
            }`}
            onClick={() => handleButtonClick(btn)}
          >
            {btn}
          </button>
        ))}
      </div>
    </div>
  );
};

export default Calculator;
