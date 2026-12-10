const displayJoke = document.getElementById("display-joke");
const button = document.getElementById("getJoke");

// Fetch joke from API
async function getRandomJoke() {
  try {
    const response = await fetch("https://api.chucknorris.io/jokes/random");
    if (!response.ok) throw new Error("Failed to fetch joke");
    const data = await response.json();
    displayJoke.textContent = data.value;
  } catch (error) {
    displayJoke.textContent = "Something Went Wrong 😢";
  }
}

// Event Listener
button.addEventListener("click", getRandomJoke);