document.getElementById("scanBtn").addEventListener("click", async () => {

    console.log("Button clicked");

    try {

        const target = document.getElementById("target").value;
        const range = document.getElementById("range").value;

        console.log("Target:", target);
        console.log("Range:", range);

        const response = await fetch("/scan", {
            method: "POST",
            headers: {
                "Content-Type": "application/json"
            },
            body: JSON.stringify({
                target: target,
                range: range
            })
        });

        console.log("Response status:", response.status);

        const data = await response.json();
        console.log(data);
        alert(`Found ${data.open_ports.length} open ports`);
        console.log("Backend data:", data);

        const resultsBody = document.getElementById("resultsBody");

        resultsBody.innerHTML = "";

        if (data.success) {

            if (data.open_ports.length === 0) {

                resultsBody.innerHTML = `
                <tr>
                    <td colspan="2">No open ports found</td>
                </tr>
                `;

            } else {

                data.open_ports.forEach(port => {

                    resultsBody.innerHTML += `
                    <tr>
                        <td>${port}</td>
                        <td class="open">Open</td>
                    </tr>
                    `;
                });
            }

        } else {

            resultsBody.innerHTML = `
            <tr>
                <td colspan="2">Error: ${data.error}</td>
            </tr>
            `;
        }

    } catch (error) {

        console.error("JavaScript Error:", error);

        alert("Check browser console (F12)");
    }
});