# Columnar Transposition Cipher

A web app that encrypts and decrypts messages using a columnar transposition cipher.
Group project for CSC 38000 (Computer Security), The City College of New York.

**Team:** Ezzeldin Moussa, Dorcas Bwenge Gaju, Sharmin Zaman

**Live demo:** https://ezzeldinamoussa.github.io/columnar-transposition-cipher/

## How it works

A transposition cipher keeps every character of the message but rearranges their order. This app has two modes:

- **Keyword columnar:** the message is written in rows under a keyword (one column per letter), and the columns are read out in the alphabetical order of the keyword's letters. If the keyword repeats a letter, those columns are read left to right.
- **Fixed columns:** the message is written in rows with a chosen number of columns and read straight down each column, left to right.

By default, spaces are treated as characters and shown as `_`, so decryption restores the original words.
With the **Ignore spaces** option on, spaces, tabs and line breaks are removed before encrypting and `_` is a normal character.
The ciphertext then has no record of where the spaces were, so decrypted text comes back without them.

No padding is added: the last row is left short, and decryption uses the message length to work out which columns are shorter.

## How to use

1. Pick a mode.
2. Optionally tick **Ignore spaces**.
3. Type your message.
4. Enter a keyword (keyword mode: at least 2 letters A to Z; other characters are ignored)
   or a number of columns (fixed mode: at least 2, and fewer than the number of characters in the message;
   spaces don't count when **Ignore spaces** is on).
5. Click **Encrypt** or **Decrypt**.

Note: unless **Ignore spaces** is on, `_` stands for a space, so it can't be used in a message you encrypt.
If your settings would leave the message unchanged (for example, as many columns as characters),
the app shows an error instead of a result.

## Run locally

No installation needed. Download or clone the repo and open `index.html` in a browser.

## Project structure

- `index.html`: page layout
- `style.css`: styling
- `cipher.js`: encryption and decryption logic
- `app.js`: connects the page to the cipher
- `TESTING.md`: test cases and results

## Team contributions

- **Ezzeldin Moussa:** encryption and decryption logic, connecting the UI to the cipher
- **Dorcas Bwenge Gaju:** UI design, page layout and styling
- **Sharmin Zaman:** testing, presentation deck
