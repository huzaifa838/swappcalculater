import {addHistory} from "./history";


export function calculate(state: any, button: string) {
  let { current, previous, operator } = state;

  // AC
  if (button === "AC") {
    return { current: "0", previous: null, operator: null };
  }

  // Invert +/- 
  if (button === "+/-") {
    return { ...state, current: (parseFloat(current) * -1).toString() };
  }

  // Percent %
  if (button === "%") {
    return { ...state, current: (parseFloat(current) / 100).toString() };
  }

  // If number
  if (!isNaN(Number(button))) {
    const updated = current === "0" ? button : current + button;
    return { ...state, current: updated };
  }

  // Decimal .
  if (button === ".") {
    if (current.includes(".")) return state;
    return { ...state, current: current + "." };
  }

  // Operators + - × ÷
  if (["+", "−", "×", "÷"].includes(button)) {
    return {
      previous: current,
      operator: button,
      current: "0",
    };
  }

  // Equal =
  if (button === "=") {
  if (!operator || previous === null) return state;

  const a = parseFloat(previous);
  const b = parseFloat(current);

  let result = 0;

  switch (operator) {
    case "+": result = a + b; break;
    case "−": result = a - b; break;
    case "×": result = a * b; break;
    case "÷": result = a / b; break;
  }

  // STORE HISTORY
  const expression = `${previous} ${operator} ${current}`;
addHistory(`${expression} = ${result}`);

  return {
    current: result.toString(),
    previous: null,
    operator: null,
  };
}

  
}
