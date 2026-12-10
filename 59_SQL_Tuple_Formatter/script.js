function formatSQL() {
    const input = document.getElementById("inputData").value.trim();
    const output = document.getElementById("outputData");

    if (!input) {
        output.textContent = "";
        return;
    }

    let prefix = "";

    // Find INSERT ... VALUES line if present
    const match = input.match(/^(.*?VALUES)\s*/is);

    if (match) {
        prefix = match[1];
    }

    // Extract every tuple: (....)
    const tupleRegex = /\(([^()]*)\)/g;
    const rows = [];
    let tuple;

    while ((tuple = tupleRegex.exec(input)) !== null) {
        const rowText = tuple[1];

        const values = [];
        let current = "";
        let inQuotes = false;

        for (let i = 0; i < rowText.length; i++) {
            const ch = rowText[i];

            if (ch === "'") {
                inQuotes = !inQuotes;
            }

            if (ch === "," && !inQuotes) {
                values.push(current.trim());
                current = "";
            } else {
                current += ch;
            }
        }

        values.push(current.trim());

        rows.push(values);
    }

    if (!rows.length) {
        output.textContent = "No tuples found.";
        return;
    }

    // Ignore column list like (first_name, last_name, ...)
    if (
        prefix &&
        rows.length > 1 &&
        rows[0].every(v => !/^'.*'$/.test(v))
    ) {
        rows.shift();
    }

    // Find max width for each column
    const widths = [];

    rows.forEach(row => {
        row.forEach((value, i) => {
            widths[i] = Math.max(widths[i] || 0, value.length);
        });
    });

    const formatted = rows.map((row, index) => {
        const cols = row.map((value, i) => value.padEnd(widths[i], " "));
        const ending = index === rows.length - 1 ? ";" : ",";

        if (prefix && index === 0) {
            return `${prefix}\n(${cols.join(", ")})${ending}`;
        }

        return `(${cols.join(", ")})${ending}`;
    });

    output.textContent = formatted.join("\n");
}

function copyFormatted() {
    const text = document.getElementById("outputData").textContent;

    if (!text.trim()) return;

    navigator.clipboard.writeText(text).then(() => {
        const msg = document.getElementById("copyMsg");
        msg.style.display = "block";

        setTimeout(() => {
            msg.style.display = "none";
        }, 1500);
    });
}