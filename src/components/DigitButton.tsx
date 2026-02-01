import { type ActionTypes } from "../types";

type ButtonProps = {
  dispatch: React.ActionDispatch<[ActionTypes]>;
  digit: string;
};

export const DigitButton = ({ dispatch, digit }: ButtonProps) => {
  return <button onClick={() => dispatch({ type: "ADD_DIGIT", payload: digit })}>{digit}</button>;
};
