/*
  app.js: connects the page to the cipher.
  Reads the user's inputs, calls the functions in cipher.js.
  Owner: Ezzeldin
*/

// Wait for the page to load so all the elements below exist.
document.addEventListener("DOMContentLoaded", () => {
  const $ = (id) => document.getElementById(id);
  const message = $("message");
  const keyword = $("keyword");
  const columns = $("columns");
  const output = $("output");
  const error = $("error");
  const copyBtn = $("copy-btn");
  const copyLabel = copyBtn.textContent;

  const getMode = () => document.querySelector('input[name="mode"]:checked').value;

  // Mode change: show only that mode's input, and clear the old result and error.
  document.querySelectorAll('input[name="mode"]').forEach((radio) => {
    radio.addEventListener("change", () => {
      $("keyword-group").classList.toggle("hidden", getMode() !== "keyword");
      $("columns-group").classList.toggle("hidden", getMode() !== "fixed");
      output.value = "";
      error.textContent = "";
    });
  });

  // Returns an error message for these inputs, or "" if they are fine.
  // Settings that would leave the message unchanged count as an error.
  function findProblem(text, mode, key, encrypting) {
    const length = [...text].length; // count characters the way cipher.js does
    if (text.trim() === "") return "Please enter a message.";
    if (encrypting && text.includes("_")) {
      return 'The message can\'t contain "_", because "_" stands for a space.';
    }

    if (mode === "keyword") {
      const order = columnOrder(mode, key);
      if (order.length < 2) return "The keyword needs at least 2 letters (A to Z).";
      // Unchanged if every character is read out in its original place.
      if (readOrder(length, order).every((pos, i) => pos === i)) {
        return "This keyword would leave the message unchanged. Try a different keyword or a longer message.";
      }
      return "";
    }

    // Fixed mode: with as many columns as characters (or more), each column
    // holds at most one character, so the text comes out unchanged.
    if (length < 3) return "Fixed columns mode needs a message of at least 3 characters.";
    if (!(Number.isInteger(key) && key >= 2 && key < length)) {
      return `Columns must be a whole number, at least 2 and less than the message length (${length}).`;
    }
    return "";
  }

  // Run cipherFn (encrypt or decrypt) if the inputs are fine;
  // otherwise show the error and clear the old result.
  function run(cipherFn) {
    const mode = getMode();
    const key = mode === "keyword" ? keyword.value : Number(columns.value);
    const problem = findProblem(message.value, mode, key, cipherFn === encrypt);
    error.textContent = problem;
    output.value = problem ? "" : cipherFn(message.value, columnOrder(mode, key));
  }

  $("encrypt-btn").addEventListener("click", () => run(encrypt));
  $("decrypt-btn").addEventListener("click", () => run(decrypt));

  // Copy the result and show "Copied!" on the button for a moment,
  // or explain in the error line why nothing was copied.
  copyBtn.addEventListener("click", () => {
    if (output.value === "") {
      error.textContent = "Nothing to copy yet. Encrypt or decrypt a message first.";
      return;
    }
    navigator.clipboard.writeText(output.value).then(
      () => {
        error.textContent = "";
        copyBtn.textContent = "Copied!";
        setTimeout(() => (copyBtn.textContent = copyLabel), 1500);
      },
      () => (error.textContent = "Couldn't copy. Select the result and copy it by hand.")
    );
  });
});
