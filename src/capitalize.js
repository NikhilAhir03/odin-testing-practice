// Returns the string with its first character in uppercase
export default function capitalize(string) {
  if (string.length === 0) {
    return string;
  }
  return string[0].toUpperCase() + string.slice(1);
}
