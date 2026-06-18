document.getElementById("scanBtn").addEventListener("click", async () => {

    console.log("Button clicked");

    try {

        // Start timer
        const startTime = performance.now();

        const target = document.getElementById("target").value;
        const range = document.getElementById("range").value;

        console.log("Target:", target);
        console.log("Range:", range);

        const button = document.getElementById("scanBtn");

        // Disable button while scanning
        button.disabled = true;
        button.innerHTML = "⏳ Scanning...";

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

        // Stop timer
        const endTime = performance.now();
        const totalTime = ((endTime - startTime) / 1000).toFixed(2);

        // Enable button again
        button.disabled = false;
        button.innerHTML = "Start Scan";

        console.log("Backend data:", data);

        // -----------------------------
        // Update Statistics
        // -----------------------------

        const startPort = Number(range.split("-")[0]);
        const endPort = Number(range.split("-")[1]);
        const totalPorts = endPort - startPort + 1;

        document.getElementById("statTarget").textContent = target;
        document.getElementById("statPorts").textContent = totalPorts;
        document.getElementById("statOpen").textContent = data.open_ports.length;
        document.getElementById("statTime").textContent = totalTime + " sec";

        // -----------------------------
        // Display Results
        // -----------------------------

        const resultsBody = document.getElementById("resultsBody");
        resultsBody.innerHTML = "";

        if (data.success) {

            if (data.open_ports.length === 0) {

                resultsBody.innerHTML = `
                <tr>
                    <td colspan="3">No open ports found</td>
                </tr>
                `;

            } else {
                data.open_ports.forEach(item => {

                resultsBody.innerHTML += `
                <tr>
                    <td>${item.port}</td>
                    <td>${item.service.toUpperCase()}</td>
                    <td class="open">🟢 Open</td>
                </tr>
                `;
             });

            }

        } else {

            resultsBody.innerHTML = `
            <tr>
                <td colspan="3">Error: ${data.error}</td>
            </tr>
            `;

        }

    } catch (error) {

        console.error("JavaScript Error:", error);

        // Re-enable button if something goes wrong
        const button = document.getElementById("scanBtn");
        button.disabled = false;
        button.innerHTML = "Start Scan";

        alert("Something went wrong. Check the browser console (F12).");

    }

});