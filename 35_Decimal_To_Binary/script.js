document.querySelector(".result-btn").addEventListener("click", decimal);

function decimal() {
  let decimal = document.getElementById("number").value;
  
  // Convert decimal to binary using toString(2)
  let binary = Number(decimal).toString(2);

  // Display result in the results container
  document.querySelector(".results-container").innerHTML = `<h1>${binary}</h1>`;
}
