import { type ActionTypes } from "../types";

type ButtonProps = {
  dispatch: React.ActionDispatch<[ActionTypes]>;
  operation: string;
};

export const OperationButton = ({ dispatch, operation }: ButtonProps) => {
  return <button onClick={() => dispatch({ type: "CHOOSE_OPERATION", payload: operation })}>{operation}</button>;
};
