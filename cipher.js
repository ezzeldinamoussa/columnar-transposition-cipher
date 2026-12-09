/*
  cipher.js: encryption and decryption logic.
  Owner: Ezzeldin
*/

// Returns the column indexes in the order they are read.
// Keyword mode: alphabetical order of the keyword's letters (A-Z only, case
// ignored). sort() is stable, so repeated letters are read left to right.
// Fixed mode: key is the number of columns, read left to right.
function columnOrder(mode, key) {
  if (mode === "fixed") return Array.from({ length: key }, (_, i) => i);
  const letters = key.toUpperCase().replace(/[^A-Z]/g, "");
  return Array.from(letters, (_, i) => i)
    .sort((a, b) => letters.charCodeAt(a) - letters.charCodeAt(b));
}

// The text is written row by row into n columns, so column c holds positions
// c, c+n, c+2n, ... Returns every position in the order the columns are read.
function readPositions(len, order) {
  const positions = [];
  for (const col of order) {
    for (let i = col; i < len; i += order.length) positions.push(i);
  }
  return positions;
}

// Encrypt: by default spaces become "_". With ignoreSpaces, all whitespace is
// removed instead and "_" is an ordinary character. Then read the columns out.
// [...text] splits by code point so characters like emoji stay whole.
function encrypt(text, order, ignoreSpaces) {
  const chars = [...(ignoreSpaces ? text.replace(/\s/g, "") : text.replace(/ /g, "_"))];
  return readPositions(chars.length, order).map((i) => chars[i]).join("");
}

// Decrypt: the k-th ciphertext character goes back to the k-th read position,
// which refills the columns. By default "_" then turns back into spaces.
// With ignoreSpaces, whitespace is removed first and nothing is turned back.
function decrypt(text, order, ignoreSpaces) {
  const chars = [...(ignoreSpaces ? text.replace(/\s/g, "") : text)];
  const positions = readPositions(chars.length, order);
  const result = [];
  for (let k = 0; k < chars.length; k++) result[positions[k]] = chars[k];
  const plain = result.join("");
  return ignoreSpaces ? plain : plain.replace(/_/g, " ");
}
