const game = { timer: 0, start: null, score: 0, timeLimit: 30, gameOver: false };

// Create Message Element
const message = document.createElement("div");
message.classList.add("message");
message.textContent = "Click to Start!";
document.body.prepend(message);

// Create Game Area
const output = document.querySelector(".output");

// Function to create and add a new box
function createBox() {
  const box = document.createElement("div");
  box.classList.add("box");
  output.append(box);
  return box;
}

// Function to generate random numbers in a range
function randomNumber(min, max) {
  return Math.floor(Math.random() * (max - min + 1) + min);
}

// Function to add the box with new random properties
function addBox() {
  if (game.gameOver) return; // Stop if game over
  game.start = new Date().getTime();
  const container = output.getBoundingClientRect();

  const size = randomNumber(40, 100);
  let box = document.querySelector(".box");

  if (box) box.remove();

  box = createBox();
  box.style.width = `${size}px`;
  box.style.height = `${size}px`;
  box.style.backgroundColor = `hsl(${randomNumber(0, 360)}, 80%, 60%)`;
  box.style.left = `${randomNumber(0, container.width - size)}px`;
  box.style.top = `${randomNumber(0, container.height - size)}px`;
  box.style.borderRadius = `${randomNumber(0, 50)}%`;

  box.addEventListener("click", handleClick);
}

// Handle click event on the box
function handleClick(event) {
  if (game.gameOver) return;
  event.target.style.display = "none";
  clearTimeout(game.timer);
  game.timer = setTimeout(addBox, randomNumber(1000, 3000));

  if (!game.start) {
    message.textContent = "Wait for the shape and click it!";
    game.start = new Date().getTime();
  } else {
    const current = new Date().getTime();
    const duration = ((current - game.start) / 1000).toFixed(2);
    game.score++;
    message.textContent = `Time: ${duration} sec | Score: ${game.score}`;
  }
}

// Start Game on Click
message.addEventListener("click", () => {
  game.score = 0;
  game.gameOver = false;
  message.textContent = "Wait for the shape...";
  addBox();

  // Start a countdown timer for game end
  setTimeout(() => {
    game.gameOver = true;
    message.textContent = `Game Over! Final Score: ${game.score}. Click to Restart.`;
  }, game.timeLimit * 1000);
});
