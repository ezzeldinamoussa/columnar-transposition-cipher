/*
  cipher.js: encryption and decryption logic.
  Owner: Ezzeldin
*/

// Returns the order in which columns are read, as a list of column indexes.
// "keyword": one column per letter, read in alphabetical order of the letters
//            (non-letters ignored, case-insensitive; sort() is stable, so
//            repeated letters keep their left-to-right order).
// "fixed":   key is the number of columns, read left to right.
function columnOrder(mode, key) {
  if (mode === "fixed") return Array.from({ length: key }, (_, i) => i);
  const letters = key.toUpperCase().replace(/[^A-Z]/g, "");
  return Array.from(letters, (_, i) => i)
    .sort((a, b) => letters.charCodeAt(a) - letters.charCodeAt(b));
}

// The text is written row by row into n columns (last row may be short), so
// the character at position i sits in column i % n. Reading column c top to
// bottom gives positions c, c+n, c+2n, ... while they are < len, so the
// first len % n columns get one extra character. This returns every position
// in the order it is read out.
function readOrder(len, order) {
  const positions = [];
  for (const col of order) {
    for (let i = col; i < len; i += order.length) positions.push(i);
  }
  return positions;
}

// Encrypt: spaces become "_", then read the columns out in order.
// [...text] splits by code point so characters like emoji stay whole.
function encrypt(text, order) {
  const chars = [...text.replace(/ /g, "_")];
  return readOrder(chars.length, order).map((i) => chars[i]).join("");
}

// Decrypt: the k-th ciphertext character goes back to the k-th position in
// read order (this refills each column), then join row by row and turn
// "_" back into spaces.
function decrypt(text, order) {
  const chars = [...text];
  const result = [];
  readOrder(chars.length, order).forEach((pos, k) => (result[pos] = chars[k]));
  return result.join("").replace(/_/g, " ");
}
