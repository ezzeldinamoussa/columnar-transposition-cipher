# Testing Documentation

## Objective

The purpose of testing is to verify that the application
correctly encrypts and decrypts messages in both keyword
and fixed columns modes.

## Test Results

| Test | Message | Key/Columns | Expected Encryption | Status |
|---|---|---|---|---|
| 1 - Keyword | Hello | CAT | eoHll | Pass |
| 2 - Fixed Columns | HELLO | 3 | HLEOL | Pass |
| 3 - Spaces | HELLO WORLD | CAT | EOODHLWLL_R | Pass |
| 4 - Repeated Letters | HELLO | APPLE | HOLEL | Pass |
| 5 - Special Characters | HELLO123! | CAT | EO3HL2L1! | Pass |
| 6 - Empty Message | Empty | CAT | Validate input | Pass |
| 7 - Invalid Columns | HELLO | 0 | Validate input | Pass |
| 8 - Empty Keyword | HELLO | Empty | Validate input | Pass |
| 9 - Longer Keyword | COMPUTER SECURITY IS IMPORTANT! | ENCRYPTION | MUMCE_!R_AOCISST_INTTRPRPEYTUIO | Pass |
| 10 - Ignore Spaces | COMPUTER SECURITY IS IMPORTANT! | ENCRYPTION | MRRCCPRS!OUOEMSITYNPITEITUTA | Pass |

## Testing Evidence

### Test 1: Keyword Mode

**Encryption:**

<img width="986" height="758" alt="Screenshot 2026-12-07 at 9 58 39 PM" src="https://github.com/user-attachments/assets/8c27a89c-3ff6-45e1-b764-c61391ff10a6" />

**Decryption:**

<img width="980" height="750" alt="Screenshot 2026-12-07 at 10 08 29 PM" src="https://github.com/user-attachments/assets/85843e33-4492-44e7-902c-50bf559efafa" />

### Test 2: Fixed Columns Mode

**Encryption:**

<img width="979" height="751" alt="Screenshot 2026-12-07 at 10 09 53 PM" src="https://github.com/user-attachments/assets/d82ffb80-0e71-44f9-9e22-b65e76b557fb" />

**Decryption:**

<img width="986" height="755" alt="Screenshot 2026-12-07 at 10 10 31 PM" src="https://github.com/user-attachments/assets/f57c880d-2227-4fd7-9e35-d1d466b0f012" />

### Test 3: Spaces Mode

**Encryption:**

<img width="1966" height="1512" alt="image" src="https://github.com/user-attachments/assets/d4ae9422-a29a-41c9-b16c-ef66bde1b8da" />

**Decryption:**

<img width="979" height="749" alt="Screenshot 2026-12-07 at 10 16 27 PM" src="https://github.com/user-attachments/assets/cb29b499-a343-4f19-920e-ba9653d9638c" />

### Test 4: Repeated Letters Mode

**Encryption:**

<img width="978" height="751" alt="Screenshot 2026-12-07 at 10 32 24 PM" src="https://github.com/user-attachments/assets/81d3eea6-76e6-4724-b96a-1e032ea9f797" />

**Decryption:**

<img width="981" height="746" alt="Screenshot 2026-12-07 at 10 33 35 PM" src="https://github.com/user-attachments/assets/45c9deb6-fc54-474f-a05b-cd63746fd5de" />

### Test 5: Special Characters Mode

**Encryption:**

<img width="976" height="746" alt="Screenshot 2026-12-07 at 10 34 43 PM" src="https://github.com/user-attachments/assets/0f5067bf-3a31-408b-92cb-900c284edd6f" />

**Decryption:**

<img width="997" height="749" alt="Screenshot 2026-12-07 at 10 35 19 PM" src="https://github.com/user-attachments/assets/28565877-6f56-47c8-b59e-07613de199ad" />

### Test 6: Empty Message Mode

**Encryption:**

<img width="987" height="790" alt="Screenshot 2026-12-07 at 10 48 50 PM" src="https://github.com/user-attachments/assets/25abf66c-bdee-4aa5-89a2-d9796323a3c3" />

**Decryption:**

<img width="979" height="787" alt="Screenshot 2026-12-07 at 10 50 44 PM" src="https://github.com/user-attachments/assets/815e4171-b8a5-4bb6-8ba3-06a22163983d" />

### Test 7: Invalid Columns Mode

**Encryption:**

<img width="989" height="793" alt="Screenshot 2026-12-07 at 10 56 56 PM" src="https://github.com/user-attachments/assets/0217e460-a0cd-414a-a42e-5486a9de7d94" />

**Decryption:**

<img width="987" height="794" alt="Screenshot 2026-12-07 at 11 04 58 PM" src="https://github.com/user-attachments/assets/6303d9bd-ff35-4b69-a9d0-fc7d764052d9" />

### Test 8: Empty Keyword Mode

**Encryption:**

<img width="983" height="796" alt="Screenshot 2026-12-07 at 11 05 40 PM" src="https://github.com/user-attachments/assets/b0e3a756-54df-48c5-987f-2cabd83de34e" />

**Decryption:**

<img width="987" height="794" alt="Screenshot 2026-12-07 at 11 05 57 PM" src="https://github.com/user-attachments/assets/0e3aa7ac-c491-4358-96a7-4cb6d5bc261b" />

### Test 9: Longer Keyword Mode

**Encryption:**

<img width="986" height="746" alt="Screenshot 2026-12-07 at 11 44 52 PM" src="https://github.com/user-attachments/assets/dfa7ff30-002d-48f4-b0dd-e863a7e8f80a" />

**Decryption:**

<img width="984" height="738" alt="Screenshot 2026-12-07 at 11 44 18 PM" src="https://github.com/user-attachments/assets/af8d1e96-2e4f-4954-ab29-8faafbb5cfe6" />

### Test 10: Ignore Spaces Mode

**Encryption:**

<img width="987" height="753" alt="Screenshot 2026-12-10 at 3 23 07 AM" src="https://github.com/user-attachments/assets/bf193f9d-27d5-4d82-9e1a-6bcd1238b1f5" />

**Decryption:**

<img width="984" height="748" alt="Screenshot 2026-12-10 at 3 23 40 AM" src="https://github.com/user-attachments/assets/86182bbf-9e8a-4a29-8a88-3fb433b27b94" />

## Conclusion

All nine test cases passed successfully. The application correctly encrypted and decrypted messages using both keyword and fixed columns modes. It also handled spaces, repeated keyword letters, special characters, and invalid inputs.
