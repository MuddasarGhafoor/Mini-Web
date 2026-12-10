const dot = document.querySelector("[dot]");
const outline = document.querySelector("[outline]");

window.addEventListener("mousemove", function (e){
    const posX = e.clientX;
    const posY = e.clientY;

    dot.style.left = `${posX}px`;
    dot.style.top = `${posY}px`;

    // outline.style.left = `${posX}px`;
    // outline.style.top = `${posY}px`;

    outline.animate({
        left: `${posX}px`,
        top: `${posY}px`,
    }, { duration: 500, fill: "forwards"})
})