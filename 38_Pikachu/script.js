document.addEventListener("DOMContentLoaded", () => {
    // Hide loading screen after 2 seconds
    setTimeout(() => {
        document.querySelector(".loading").style.opacity = "0";
        setTimeout(() => document.querySelector(".loading").remove(), 500);
    }, 5000);

    // Mouse trail effect
    document.addEventListener("mousemove", (e) => {
        const trail = document.createElement("div");
        trail.classList.add("trail");
        document.body.appendChild(trail);

        trail.style.left = `${e.pageX - 10}px`;
        trail.style.top = `${e.pageY - 10}px`;

        setTimeout(() => trail.remove(), 500);
    });
});
