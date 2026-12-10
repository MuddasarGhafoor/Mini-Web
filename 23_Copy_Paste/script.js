document.addEventListener("copy", (event) => {
    const selectedData = window.getSelection().toString();

    event.clipboardData.setData(
        "text/plain",
        "Copied it anyway? This page did ask you not to. Haha..."
    );

    event.preventDefault();
});