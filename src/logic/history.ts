let history: string[] = [];

export function addHistory(entry: string) {
  history.push(entry);
}

export function getHistory() {
  return history;
}

export function clearHistory() {
  history = [];
}
