# Columnar Transposition Cipher

A web app that encrypts and decrypts messages using a columnar transposition cipher.
Group project for CSC 38000 (Computer Security), The City College of New York.

**Team:** Ezzeldin Moussa, Dorcas Bwenge Gaju, Sharmin Zaman

**Live demo:** _link coming soon_

## How it works

A transposition cipher keeps every character of the message but rearranges their order. This app has two modes:

- **Keyword columnar:** the message is written in rows under a keyword (one column per letter), and the columns are read out in the alphabetical order of the keyword's letters. If the keyword repeats a letter, those columns are read left to right.
- **Fixed columns:** the message is written in rows with a chosen number of columns and read straight down each column, left to right.

Spaces are treated as characters and shown as `_`, so decryption restores the original words.
No padding is added: the last row is left short, and decryption uses the message length to work out which columns are shorter.

## How to use

1. Pick a mode.
2. Type your message.
3. Enter a keyword (keyword mode) or a number of columns (fixed mode).
4. Click **Encrypt** or **Decrypt**.

Note: `_` stands for a space, so it can't be used as a regular character in messages.

## Run locally

No installation needed. Download or clone the repo and open `index.html` in a browser.

## Project structure

- `index.html`: page layout
- `style.css`: styling
- `cipher.js`: encryption and decryption logic
- `app.js`: connects the page to the cipher

## Team contributions

- **Ezzeldin Moussa:** encryption and decryption logic, connecting the UI to the cipher
- **Dorcas Bwenge Gaju:** UI design, page layout and styling
- **Sharmin Zaman:** testing, presentation deck
