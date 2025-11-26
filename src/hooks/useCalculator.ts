import { useState } from "react";
import { calculate } from "../logic/calcLogic";

export default function useCalculator() {
  const [state, setState] = useState({
    current: "0",
    previous: null,
    operator: null,
  });

  function handlePress(button: string) {
    setState(prevState => calculate(prevState, button));
  }

  return {
    value: state.current,
    press: handlePress,
  };
}
