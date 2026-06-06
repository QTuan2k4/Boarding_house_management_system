export function getChangedFields<T extends object>(original: T, updated: T): Partial<T> {
  const result: Partial<T> = {};
  for (const key in updated) {
    if (Object.prototype.hasOwnProperty.call(updated, key)) {
      const originalValue = original[key];
      const updatedValue = updated[key];

      if (originalValue !== updatedValue) {
        result[key] = updatedValue;
      }
    }
  }
  return result;
}
