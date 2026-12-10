const textInput = document.querySelector(".text-input");
const wordCountElement = document.querySelector(".word-count");
const letterCountElement = document.querySelector(".letter-count");
const spaceCountElement = document.querySelector(".space-count");

textInput.addEventListener("input", () => {
  const text = textInput.value.trim();
  
  const words = text.match(/\b\w+\b/g) || [];
  const letters = text.match(/[a-zA-Z]/g) || [];
  const spaces = text.match(/\s/g) || [];

  wordCountElement.textContent = words.length;
  letterCountElement.textContent = letters.length;
  spaceCountElement.textContent = spaces.length;
});
