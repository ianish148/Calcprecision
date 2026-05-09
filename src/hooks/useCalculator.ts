import { useState, useCallback } from 'react';
import { HistoryItem, CalculatorState } from './types';

export function useCalculator() {
  const [state, setState] = useState<CalculatorState>({
    currentValue: '0',
    previousValue: null,
    operator: null,
    displayValue: '0',
    isNewInput: true,
    history: [],
  });

  const formatNumber = useCallback((num: string, precision?: number) => {
    if (num === 'Error') return num;
    const n = parseFloat(num);
    if (isNaN(n)) return num;
    
    // Fixed precision if requested
    const processedNum = precision !== undefined ? n.toFixed(precision) : num;
    const parts = processedNum.toString().split('.');
    parts[0] = parts[0].replace(/\B(?=(\d{3})+(?!\d))/g, ',');
    return parts.join('.');
  }, []);

  const calculate = useCallback((first: number, second: number, op: string) => {
    switch (op) {
      case '+': return first + second;
      case '-': return first - second;
      case '×': return first * second;
      case '÷': return second !== 0 ? first / second : NaN;
      case '%': return first % second;
      default: return second;
    }
  }, []);

  const handleInput = useCallback((val: string) => {
    setState((prev) => {
      let nextValue = prev.currentValue;

      if (prev.isNewInput) {
        nextValue = val === '.' ? '0.' : val;
      } else {
        if (val === '.' && nextValue.includes('.')) return prev;
        nextValue = nextValue === '0' && val !== '.' ? val : nextValue + val;
      }

      return {
        ...prev,
        currentValue: nextValue,
        displayValue: nextValue,
        isNewInput: false,
      };
    });
  }, []);

  const handleOperator = useCallback((op: string) => {
    setState((prev) => {
      if (prev.operator && !prev.isNewInput) {
        const result = calculate(
          parseFloat(prev.previousValue!),
          parseFloat(prev.currentValue),
          prev.operator
        );
        return {
          ...prev,
          previousValue: result.toString(),
          currentValue: result.toString(),
          displayValue: result.toString(),
          operator: op,
          isNewInput: true,
        };
      }

      return {
        ...prev,
        previousValue: prev.currentValue,
        operator: op,
        isNewInput: true,
      };
    });
  }, [calculate]);

  const handleEqual = useCallback(() => {
    setState((prev) => {
      if (!prev.operator || !prev.previousValue) return prev;

      const first = parseFloat(prev.previousValue);
      const second = parseFloat(prev.currentValue);
      const result = calculate(first, second, prev.operator);
      
      const expression = `${formatNumber(prev.previousValue)} ${prev.operator} ${formatNumber(prev.currentValue)}`;
      const resultStr = result.toString();

      const newHistoryItem: HistoryItem = {
        id: Math.random().toString(36).substr(2, 9),
        expression,
        result: formatNumber(resultStr),
        timestamp: new Date(),
      };

      return {
        ...prev,
        currentValue: resultStr,
        displayValue: resultStr,
        previousValue: null,
        operator: null,
        isNewInput: true,
        history: [newHistoryItem, ...prev.history].slice(0, 20),
      };
    });
  }, [calculate]);

  const handleClear = useCallback(() => {
    setState((prev) => ({
      ...prev,
      currentValue: '0',
      previousValue: null,
      operator: null,
      displayValue: '0',
      isNewInput: true,
    }));
  }, []);

  const handlePercent = useCallback(() => {
    setState((prev) => {
      const val = parseFloat(prev.currentValue) / 100;
      return {
        ...prev,
        currentValue: val.toString(),
        displayValue: val.toString(),
      };
    });
  }, []);

  const handleToggleSign = useCallback(() => {
    setState((prev) => {
      const val = (parseFloat(prev.currentValue) * -1).toString();
      return {
        ...prev,
        currentValue: val,
        displayValue: val,
      };
    });
  }, []);

  return {
    state,
    handleInput,
    handleOperator,
    handleEqual,
    handleClear,
    handlePercent,
    handleToggleSign,
    formatNumber,
  };
}
