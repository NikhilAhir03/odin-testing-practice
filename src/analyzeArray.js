// Returns an object with the average, smallest, largest and number of values
export default function analyzeArray(numbers) {
  if (numbers.length === 0) {
    throw new Error("Array must not be empty");
  }

  const sum = numbers.reduce((total, number) => total + number, 0);

  return {
    average: sum / numbers.length,
    min: Math.min(...numbers),
    max: Math.max(...numbers),
    length: numbers.length,
  };
}
