export const initialCalculatorState = {
  currentOperand: "0",
  previousOperand: null,
  operation: null,
  overwrite: true,
} as CalculatorState;

export type CalculatorState = {
  currentOperand: string | null;
  previousOperand: string | null;
  operation: string | null;
  overwrite: boolean;
};

export type ActionTypes = {
  type: "ADD_DIGIT" | "CHOOSE_OPERATION" | "CLEAR" | "DELETE_DIGIT" | "EVALUATE";
  payload?: string;
};
