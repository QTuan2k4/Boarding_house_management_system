import { useState } from 'react';

export const useSelectedRow = <T = unknown>(clearDelay = 0) => {
  const [selectedRow, setSelectedRow] = useState<T | null>(null);
  const selectRow = (row: T) => setSelectedRow(row);
  const clearSelectedRow = () => {
    if (clearDelay) {
      setTimeout(() => setSelectedRow(null), clearDelay);
    } else {
      setSelectedRow(null);
    }
  };
  return { selectedRow, selectRow, clearSelectedRow };
};
