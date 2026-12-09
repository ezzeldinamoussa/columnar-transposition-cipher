/*
  app.js: connects the page to the cipher.
  Reads the user's inputs, calls the functions in cipher.js.
  Owner: Ezzeldin
*/

function $(id) {
  return document.getElementById(id);
}

const message = $("message");
const keyword = $("keyword");
const columns = $("columns");
const ignoreBox = $("ignore-spaces");
const output = $("output");
const error = $("error");
const copyBtn = $("copy-btn");
const copyLabel = copyBtn.textContent;
let copyTimer;

function getMode() {
  return document.querySelector("input[name=mode]:checked").value;
}

// Show the input and hints that match the current mode and Ignore spaces option.
// Also runs on load, because some browsers keep these settings after a reload.
function showSettings() {
  $("keyword-group").classList.toggle("hidden", getMode() !== "keyword");
  $("columns-group").classList.toggle("hidden", getMode() !== "fixed");
  $("spaces-kept-hint").classList.toggle("hidden", ignoreBox.checked);
  $("spaces-ignored-hint").classList.toggle("hidden", !ignoreBox.checked);
  $("underscore-hint").classList.toggle("hidden", ignoreBox.checked);
}

// Changing a setting also clears the old result and error.
for (const input of document.querySelectorAll("input[name=mode], #ignore-spaces")) {
  input.addEventListener("change", () => {
    showSettings();
    output.value = "";
    error.textContent = "";
  });
}
showSettings();

// Returns an error message for these inputs, or "" if they are fine.
// Settings that would leave the message unchanged count as an error.
function findProblem(text, mode, key, encrypting, ignoreSpaces) {
  if (text.trim() === "") return "Please enter a message.";
  if (encrypting && !ignoreSpaces && text.includes("_")) {
    return `The message can't contain "_", because "_" stands for a space.`;
  }
  // Count the characters the cipher will move, the way cipher.js does.
  const length = [...(ignoreSpaces ? text.replace(/\s/g, "") : text)].length;
  const spacesNote = ignoreSpaces ? ", not counting spaces" : "";

  if (mode === "keyword") {
    const order = columnOrder(mode, key);
    if (order.length < 2) return "The keyword needs at least 2 letters (A to Z).";
    // Unchanged if every character is read out in its original place.
    if (readPositions(length, order).every((pos, i) => pos === i)) {
      return "This keyword wouldn't rearrange the message. Try a different keyword or a longer message.";
    }
    return "";
  }

  // Fixed mode: with as many columns as characters (or more), each column
  // holds at most one character, so the text comes out unchanged.
  if (length < 3) return `Fixed columns mode needs a message of at least 3 characters${spacesNote}.`;
  if (!(Number.isInteger(key) && key >= 2 && key < length)) {
    return `Columns must be a whole number, at least 2 and less than the message length (${length}${spacesNote}).`;
  }
  return "";
}

// Encrypt or decrypt if the inputs are fine;
// otherwise show the error and clear the old result.
function run(encrypting) {
  const mode = getMode();
  const key = mode === "keyword" ? keyword.value : Number(columns.value);
  const ignoreSpaces = ignoreBox.checked;
  const problem = findProblem(message.value, mode, key, encrypting, ignoreSpaces);
  const cipherFn = encrypting ? encrypt : decrypt;
  error.textContent = problem;
  output.value = problem ? "" : cipherFn(message.value, columnOrder(mode, key), ignoreSpaces);
}

$("encrypt-btn").addEventListener("click", () => run(true));
$("decrypt-btn").addEventListener("click", () => run(false));

// Copy the result and show "Copied!" on the button for a moment,
// or explain in the error line why nothing was copied.
copyBtn.addEventListener("click", () => {
  if (output.value === "") {
    error.textContent = "Nothing to copy yet. Encrypt or decrypt a message first.";
    return;
  }
  navigator.clipboard.writeText(output.value)
    .then(() => {
      error.textContent = "";
      copyBtn.textContent = "Copied!";
      clearTimeout(copyTimer); // a quick second click restarts the timer
      copyTimer = setTimeout(() => {
        copyBtn.textContent = copyLabel;
      }, 1500);
    })
    .catch(() => {
      error.textContent = "Couldn't copy. Select the result and copy it by hand.";
    });
});
