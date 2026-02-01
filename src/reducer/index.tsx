import { initialCalculatorState, type ActionTypes, type CalculatorState } from "../types";
import { evaluate } from "../utils";

export const AppReducer = (state: CalculatorState, { type, payload }: ActionTypes): CalculatorState => {
  switch (type) {
    case "ADD_DIGIT":
      if (state.overwrite) {
        return {
          ...state,
          currentOperand: payload!,
          overwrite: false,
        };
      }
      if (payload === "0" && state.currentOperand === "0") {
        return state;
      }
      if (payload === "." && state?.currentOperand?.includes(".")) {
        return state;
      }

      return {
        ...state,
        currentOperand: `${state.currentOperand || ""}${payload}`,
      };
    case "CHOOSE_OPERATION":
      if (state.currentOperand == null && state.previousOperand == null) {
        return state;
      }

      if (state.currentOperand == null) {
        return {
          ...state,
          operation: payload!,
        };
      }

      if (state.previousOperand == null) {
        return {
          ...state,
          operation: payload!,
          previousOperand: state.currentOperand,
          currentOperand: null,
        };
      }

      return {
        ...state,
        previousOperand: evaluate(state),
        operation: payload!,
        currentOperand: null,
      };
    case "CLEAR":
      return initialCalculatorState;
    case "DELETE_DIGIT":
      if (state.overwrite) {
        return {
          ...state,
          overwrite: false,
          currentOperand: null,
        };
      }
      if (state.currentOperand == null) return state;
      if (state.currentOperand.length === 1) {
        return { ...state, currentOperand: null };
      }

      return {
        ...state,
        currentOperand: state.currentOperand.slice(0, -1),
      };
    case "EVALUATE":
      if (state.operation == null || state.currentOperand == null || state.previousOperand == null) {
        return state;
      }

      return {
        ...state,
        overwrite: true,
        previousOperand: null,
        operation: null,
        currentOperand: evaluate(state),
      };
    default:
      return state;
  }
};
