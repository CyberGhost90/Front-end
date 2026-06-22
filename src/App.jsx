import { useState } from "react";
import "./App.css";

function App() {
  //const properties to use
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

  const [length, setLength] = useState(12);
  

  function generatePassword(length) {
    let password = "";

    while (password.length < length) {
      const randomIndex = Math.floor(Math.random() * allCharacters.length);
      password += allCharacters[randomIndex];
    }
    if (validatePassword(password)) {
      return password;
    } else {
      return password;
    }
  }

  function validatePassword(password) {
    return (
      password.length >= 8 &&
      letters.some((char) => password.includes(char)) && // at least one uppercase letter
      letters.some((char) => password.includes(char.toLowerCase())) && // at least one lowercase letter
      numbers.some((char) => password.includes(char)) && // at least one digit
      specialCharacters.some((char) => password.includes(char)) // at least one special character
    ); // at least one special character
  }

  return (
    <>
      <section id="center">
        <div>
          <h1>Get started</h1>
          <p>
            Generate a unique password with a click of a button. This is a
            simple password generator built with React and Vite.
          </p>

          <button
            type="button"
            className="counter"
            onClick={() => generatePassword(length)}
          >
            Generate Password
          </button>
        </div>
        //text input to paste the generated password into//
        <>
          <input
            type="number"
            placeholder="enter password length"
            value={length}
            onChange={(e) => setLength(parseInt(e.target.value))}
          />
        </>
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
              <a href="https://github.com/CyberGhost90" target="_blank">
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
              <a href="https://dev.to/god90" target="_blank">
                <svg
                  className="button-icon"
                  role="presentation"
                  aria-hidden="true"
                >
                  <use href="/assets/icons.svg#dev-icon"></use>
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
