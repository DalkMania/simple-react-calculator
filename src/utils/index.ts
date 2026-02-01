import type { CalculatorState } from "../types";

export const evaluate = ({ currentOperand, previousOperand, operation }: CalculatorState): string => {
  const prev = parseFloat(previousOperand!);
  const current = parseFloat(currentOperand!);
  if (isNaN(prev) || isNaN(current)) return "";
  let computation;
  switch (operation) {
    case "+":
      computation = prev + current;
      break;
    case "-":
      computation = prev - current;
      break;
    case "*":
      computation = prev * current;
      break;
    case "÷":
      computation = prev / current;
      break;
  }

  return computation?.toString() || "";
};

const INTEGER_FORMATTER = new Intl.NumberFormat("en-us", {
  maximumFractionDigits: 0,
});

export const formatOperand = (operand: string) => {
  if (operand == null) return;
  const [integer, decimal] = operand.split(".");
  if (decimal == null) return INTEGER_FORMATTER.format(Number(integer));
  return `${INTEGER_FORMATTER.format(Number(integer))}.${decimal}`;
};
