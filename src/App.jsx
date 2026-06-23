import { useState } from "react";
import "./App.css";

//create an array of special characters, letters, and numbers to use in the password generator
const specialCharacters = [
  "!",
  "@",
  "#",
  "$",
  "%",
  "^",
  "&",
  "*",
  "(",
  ")",
  ",",
  ".",
  "?",
  '"',
  ":",
  "{",
  "}",
  "|",
  "<",
  ">",
];
const letters = [
  "A",
  "B",
  "C",
  "D",
  "E",
  "F",
  "G",
  "H",
  "I",
  "J",
  "K",
  "L",
  "M",
  "N",
  "O",
  "P",
  "Q",
  "R",
  "S",
  "T",
  "U",
  "V",
  "W",
  "X",
  "Y",
  "Z",
  "a",
  "b",
  "c",
  "d",
  "e",
  "f",
  "g",
  "h",
  "i",
  "j",
  "k",
  "l",
  "m",
  "n",
  "o",
  "p",
  "q",
  "r",
  "s",
  "t",
  "u",
  "v",
  "w",
  "x",
  "y",
  "z",
];
const numbers = ["0", "1", "2", "3", "4", "5", "6", "7", "8", "9"];
const allCharacters = [...letters, ...numbers, ...specialCharacters];

function App() {
  //a strong password is 16 characters long
  const [length, setLength] = useState(16);
  const [generatedPassword, setGeneratedPassword] = useState("");
  // State to manage the copy button text
  const [copyStatus, setCopyStatus] = useState("Copy");

  // Function to validate the generated password
  const validatePassword = (password) => {
    const hasUpperCase = /[A-Z]/.test(password);
    const hasLowerCase = /[a-z]/.test(password);
    const hasNumbers = /[0-9]/.test(password);
    const hasSpecial = /[!@#$%^&*(),.?":{}|<>]/.test(password);
    return (
      password.length >= 8 &&
      hasUpperCase &&
      hasLowerCase &&
      hasNumbers &&
      hasSpecial
    );
  }; //validatePassowrd

  // Function to generate a random password
  //this function is poor and needs to be improved because random can have a pattern
  const generatePassword = () => {
    let isValid = false;
    let newPassword = "";

    while (!isValid) {
      newPassword = "";
      for (let i = 0; i < length; i++) {
        const randomIndex = Math.floor(Math.random() * allCharacters.length);
        newPassword += allCharacters[randomIndex];
      }
      isValid = validatePassword(newPassword);
    } //while

    setGeneratedPassword(newPassword);
    setCopyStatus("Copy"); // Reset status when new password is generated
  }; //generatePassword

  // Function to copy the generated password to the clipboard
  //first intro to API
  const copyToClipboard = async () => {
    if (!generatedPassword) return; // Prevent copying empty strings

    try {
      await navigator.clipboard.writeText(generatedPassword);
      setCopyStatus("Copied!");
      // Reset the button text after 2 seconds
      setTimeout(() => {
        setCopyStatus("Copy");
      }, 2000);
    } catch (err) {
      console.error("Clipboard operation failed:", err);
      setCopyStatus("Failed");
    }
  }; //copyToClipboard

  return (
    <>
      <section id="center">
        <div>
          <h1>Get started</h1>
          <p>
            Generate a unique password with a click of a button. This is a
            simple password generator built with React and Vite.
          </p>

          <button type="button" className="counter" onClick={generatePassword}>
            Generate Password
          </button>
        </div>

        {/* Output field with inline Copy button */}
        <div style={{ marginTop: "20px", display: "flex", gap: "10px" }}>
          <input
            type="text"
            readOnly
            value={generatedPassword}
            placeholder="Generated password will appear here"
            style={{ width: "100%", padding: "8px" }}
          />
          <button
            type="button"
            onClick={copyToClipboard}
            disabled={!generatedPassword}
            style={{
              padding: "8px 16px",
              cursor: generatedPassword ? "pointer" : "not-allowed",
            }}
          >
            {copyStatus}
          </button>
        </div>

        {/* Input field for length */}
        <div style={{ marginTop: "20px" }}>
          <label htmlFor="length-input">Password Length: </label>
          <input
            id="length-input"
            type="number"
            min="8"
            max="128"
            placeholder="enter password length"
            value={length}
            onChange={(e) => setLength(parseInt(e.target.value) || 8)}
          />
        </div>
      </section>

      <div className="ticks"></div>

      <section id="next-steps">
        <div id="social">
          <svg className="icon" role="presentation" aria-hidden="true">
            <use href="/icons.svg#social-icon"></use>
          </svg>
          <h2>Connect with *THE KING*</h2>
          <ul>
            <li>
              <a
                href="https://github.com/CyberGhost90"
                target="_blank"
                rel="noreferrer"
              >
                <svg
                  className="button-icon"
                  role="presentation"
                  aria-hidden="true"
                >
                  <use href="/icons.svg#github-icon"></use>
                </svg>
                GitHub
              </a>
            </li>
            <li>
              <a
                href="https://discord.com/channels/kingromeo10520"
                target="_blank"
                rel="noreferrer"
              >
                <svg
                  className="button-icon"
                  role="presentation"
                  aria-hidden="true"
                >
                  <use href="/icons.svg#discord-icon"></use>
                </svg>
                Discord
              </a>
            </li>
            <li>
              <a href="https://dev.to/god90" target="_blank" rel="noreferrer">
                <svg
                  className="button-icon"
                  role="presentation"
                  aria-hidden="true"
                >
                  <use href="src/assets/dev.svg"></use>
                </svg>
                Dev
              </a>
            </li>
          </ul>
        </div>
      </section>

      <div className="ticks"></div>
      <section id="spacer"></section>
    </>
  );
}

export default App;
