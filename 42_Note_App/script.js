const notesContainer = document.querySelector(".notes-container");
const createBtn = document.querySelector(".btn");
let notes = document.querySelectorAll(".input-box");

function showNotes() {
    notesContainer.innerHTML = localStorage.getItem("notes");
}
showNotes()

function updateStorage() {
    localStorage.setItem("notes", notesContainer.innerHTML);
}

createBtn.addEventListener("click", () => {
    let inputBox = document.createElement("p");
    let span = document.createElement("span"); // Create span
    let icon = document.createElement("ion-icon");

    inputBox.className = "input-box";
    inputBox.setAttribute("contenteditable", "true");

    // Set ion-icon attributes
    icon.setAttribute("name", "trash-outline");
    icon.setAttribute("class", "delete-icon");

    // Prevent the icon from interfering with text editing
    span.setAttribute("contenteditable", "false");
    span.appendChild(icon);

    // Append span inside the inputBox
    inputBox.appendChild(span);

    // Append inputBox to the notesContainer
    notesContainer.appendChild(inputBox);
});

// Delete note when clicking the trash icon
notesContainer.addEventListener("click", function(e) {
    if (e.target.classList.contains("delete-icon")) {
        e.target.closest(".input-box").remove(); // Removes the entire <p> element
        updateStorage();
    }
    else if(e.target.tagName === "P"){
        notes = document.querySelectorAll(".input-box");
        notes.forEach(nt => {
            nt.onkeyup = function() {
                updateStorage();
            }
        })
    }
});

document.addEventListener("keydown", event => {
    if(event.key === "Enter"){
        document.execCommand("insertLineBreak");
        event.preventDefault();
    }
})