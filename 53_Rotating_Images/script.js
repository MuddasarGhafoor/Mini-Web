const imageContainer = document.querySelector(".image-container");
let x = 0;

document.getElementById("prev").onclick = () => rotate(x += 45);
document.getElementById("next").onclick = () => rotate(x -= 45);

function rotate() {
  imageContainer.style.transform = `perspective(1000px) rotateY(${x}deg)`;
}
