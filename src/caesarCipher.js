const ALPHABET_LENGTH = 26;

// Moves one letter along the alphabet, wrapping around from z to a
function shiftLetter(letter, shift) {
  const start = letter === letter.toUpperCase() ? 65 : 97; // "A" or "a"
  const position = letter.charCodeAt(0) - start;
  // The extra "+ ALPHABET_LENGTH) % ALPHABET_LENGTH" handles negative shifts
  const newPosition = (((position + shift) % ALPHABET_LENGTH) + ALPHABET_LENGTH) % ALPHABET_LENGTH;
  return String.fromCharCode(start + newPosition);
}

export default function caesarCipher(string, shift) {
  return string
    .split("")
    .map((character) => (/[a-z]/i.test(character) ? shiftLetter(character, shift) : character))
    .join("");
}
