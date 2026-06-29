// -----------------------------
// Toast message 
// -----------------------------
function showToast(message, type = "success") {

    const toast = document.getElementById("toast");

    toast.textContent = message;

    toast.className = "toast " + type + " show";

    setTimeout(() => {

        toast.classList.remove("show");

    }, 3000);

}
// -----------------------------
// Start Scan
// -----------------------------

document.getElementById("scanBtn").addEventListener("click", async () => {

    console.log("Button clicked");

    const button = document.getElementById("scanBtn");
    const errorBox = document.getElementById("errorMessage");

    errorBox.textContent = "";

    document.getElementById("target").classList.remove("error");
    document.getElementById("range").classList.remove("error");

    const target = document.getElementById("target").value.trim();
    const range = document.getElementById("range").value.trim();

    // -----------------------------
    // Input Validation
    // -----------------------------

    if (target === "") {

        errorBox.textContent = "Please enter a target IP or domain.";
        document.getElementById("target").classList.add("error");
        return;

    }

    if (range === "") {

        errorBox.textContent = "Please enter a port range.";
        document.getElementById("range").classList.add("error");
        return;

    }

    const regex = /^\d+\-\d+$/;

    if (!regex.test(range)) {

        errorBox.textContent = "Port range must be in the format 1-100.";
        document.getElementById("range").classList.add("error");
        return;

    }

    const startPort = Number(range.split("-")[0]);
    const endPort = Number(range.split("-")[1]);

    if (startPort < 1 || endPort > 1024) {

        errorBox.textContent = "Ports must be between 1 and 1024.";
        document.getElementById("range").classList.add("error");
        return;

    }

    if (startPort > endPort) {

        errorBox.textContent = "Starting port cannot be greater than ending port.";
        document.getElementById("range").classList.add("error");
        return;

    }

    try {

        const startTime = performance.now();

        button.disabled = true;
        button.innerHTML = "⏳ Scanning...";

        // -----------------------------
        // Progress Bar
        // -----------------------------

        const progressBar = document.getElementById("progressBar");
        const progressText = document.getElementById("progressText");

        let progress = 0;

        progressBar.style.width = "0%";
        progressText.textContent = "Starting scan...";

        const progressInterval = setInterval(() => {

            if (progress < 90) {

                progress += 5;

                progressBar.style.width = progress + "%";
                progressText.textContent = "Scanning... " + progress + "%";

            }

        }, 200);

        // -----------------------------
        // Send Request
        // -----------------------------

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

        const data = await response.json();

        clearInterval(progressInterval);

        progressBar.style.width = "100%";
        progressText.textContent = "Scan Complete!";

        setTimeout(() => {

            progressBar.style.width = "0%";
            progressText.textContent = "Ready to scan";

        }, 2000);

        button.disabled = false;
        button.innerHTML = "Start Scan";

        // -----------------------------
        // Statistics
        // -----------------------------

        const endTime = performance.now();
        const totalTime = ((endTime - startTime) / 1000).toFixed(2);

        const totalPorts = endPort - startPort + 1;

        document.getElementById("statTarget").textContent = target;
        document.getElementById("statPorts").textContent = totalPorts;
        document.getElementById("statOpen").textContent = data.open_ports.length;
        document.getElementById("statTime").textContent = totalTime + " sec";

        // -----------------------------
        // Results Table
        // -----------------------------

        const resultsBody = document.getElementById("resultsBody");

        resultsBody.innerHTML = "";

        if (data.success) {

            document.getElementById("exportBtn").disabled = false;

            if (data.open_ports.length === 0) {

                resultsBody.innerHTML = `
                    <tr>
                        <td colspan="4">No open ports found</td>
                    </tr>
                `;

            } else {

                data.open_ports.forEach(item => {

                    resultsBody.innerHTML += `
                        <tr>
                            <td>${item.port}</td>
                            <td>${item.service}</td>
                            <td>${item.banner}</td>
                            <td class="open">🟢 Open</td>
                        </tr>
                    `;

                });

            }

            loadHistory();

        } else {

            document.getElementById("exportBtn").disabled = true;

            resultsBody.innerHTML = `
                <tr>
                    <td colspan="4">Error: ${data.error}</td>
                </tr>
            `;

        }

    } catch (error) {

        console.error(error);

        button.disabled = false;
        button.innerHTML = "Start Scan";

        document.getElementById("exportBtn").disabled = true;

        showToast("Something went wrong.", "error");

    }

});

// -----------------------------
// Export CSV
// -----------------------------

document.getElementById("exportBtn").addEventListener("click", () => {

    window.location.href = "/export";

});

// -----------------------------
// Load Scan History
// -----------------------------

async function loadHistory() {

    const response = await fetch("/history");

    const history = await response.json();

    const list = document.getElementById("historyList");

    list.innerHTML = "";

    if (history.length === 0) {

        list.innerHTML = "<p>No scan history available.</p>";
        return;

    }
    history.forEach(scan => {

        list.innerHTML += `

        <div class="history-item">

            <input
                type="checkbox"
                class="history-checkbox"
                value="${scan.id}"
            >

            <div class="history-info">

                <strong>${scan.target}</strong><br>

                Range : ${scan.range}<br>

                Open Ports : ${scan.open_ports}<br>

                Time : ${scan.time}

            </div>

        </div>

        `;

    });
}
// -----------------------------
// Delete Scan History
// -----------------------------
document.getElementById("deleteSelectedBtn").addEventListener("click", async () => {

    const selectedIds = [];

    document.querySelectorAll(".history-checkbox:checked").forEach(box => {

        selectedIds.push(Number(box.value));

    });

    if (selectedIds.length === 0) {

        showToast("Please select at least one scan history");

        return;

    }

    const confirmDelete = confirm(

        `Delete ${selectedIds.length} selected scan(s)?`

    );

    if (!confirmDelete) {

        return;

    }

    const response = await fetch("/delete_history", {

        method: "POST",

        headers: {

            "Content-Type": "application/json"

        },

        body: JSON.stringify({

            ids: selectedIds

        })

    });

    const data = await response.json();

    if (data.success) {

        await loadHistory();

       showToast("Scan History successfully deleted");

    }

});
// -----------------------------
// Clear Scan History
// -----------------------------
document.getElementById("clearHistoryBtn").addEventListener("click", async () => {

    const confirmDelete = confirm("Are you sure you want to delete all scan history?");

    if (!confirmDelete) return;

    const response = await fetch("/clear_history", {

        method: "POST"

    });

    const data = await response.json();

    if (data.success) {

        loadHistory();

    }

});


// -----------------------------
// Initial Page Load
// -----------------------------
loadHistory();

// -----------------------------
// Analytics 
// -----------------------------

async function loadAnalytics() {

    const response = await fetch("/analytics");

    const data = await response.json();

    document.getElementById("totalScans").textContent =
        data.total_scans;

    document.getElementById("uniqueHosts").textContent =
        data.unique_hosts;

    document.getElementById("totalOpenPorts").textContent =
        data.total_open_ports;

    document.getElementById("averageOpenPorts").textContent =
        data.average_open_ports;

}

loadAnalytics();