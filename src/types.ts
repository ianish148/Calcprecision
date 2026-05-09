export type CalculatorMode = 'Basic' | 'Scientific' | 'History';

export interface HistoryItem {
  id: string;
  expression: string;
  result: string;
  timestamp: Date;
}

export interface CalculatorState {
  currentValue: string;
  previousValue: string | null;
  operator: string | null;
  displayValue: string;
  isNewInput: boolean;
  history: HistoryItem[];
}
