document.addEventListener("copy", (event) => {
    const selectedData = window.getSelection().toString();

    event.clipboardData.setData(
        "text/plain",
        "kr dia na copy paste, bola bhi tha mtt krna"
    );

    event.preventDefault();
});