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

        const errorBox = document.getElementById("errorMessage");
        errorBox.textContent = "";

        document.getElementById("target").classList.remove("error");
        document.getElementById("range").classList.remove("error");
        if(target.trim() === ""){

            errorBox.textContent = "Please enter a target IP or domain.";

            document.getElementById("target").classList.add("error");

            return;

        }

        if(range.trim() === ""){

            errorBox.textContent = "Please enter a port range.";

            document.getElementById("range").classList.add("error");

            return;

        }
        const regex = /^\d+\-\d+$/;

        if(!regex.test(range)){

            errorBox.textContent = "Port range must be in the format 1-100.";

            document.getElementById("range").classList.add("error");

            return;

        }
        const progressBar = document.getElementById("progressBar");
        const progressText = document.getElementById("progressText");

        let progress = 0;

        progressBar.style.width = "0%";
        progressText.textContent = "Starting scan...";
        const progressInterval = setInterval(() => {

            if(progress < 90){

                progress += 5;

                progressBar.style.width = progress + "%";

                progressText.textContent =
                    "Scanning... " + progress + "%";

            }

        },200);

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
        clearInterval(progressInterval);

        progressBar.style.width = "100%";

        progressText.textContent = "Scan Complete!";
        setTimeout(()=>{

            progressBar.style.width="0%";

            progressText.textContent="Ready to scan";

        },2000);
        

    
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

        if(startPort < 1 || endPort > 65535){

            errorBox.textContent = "Ports must be between 1 and 1024.";

            document.getElementById("range").classList.add("error");

            return;

        }

        if(startPort > endPort){

            errorBox.textContent = "Starting port cannot be greater than ending port.";

            document.getElementById("range").classList.add("error");

            return;

        }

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
            document.getElementById("exportBtn").disabled = false;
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
                    <td>${item.service.charAt(0).toUpperCase() + item.service.slice(1)}</td>
                    <td class="open">🟢 Open</td>
                </tr>
                `;
             });

            }

        } else {
            document.getElementById("exportBtn").disabled = true;
            resultsBody.innerHTML = `
            <tr>
                <td colspan="3">Error: ${data.error}</td>
            </tr>
            `;

        }

    } catch (error) {
        document.getElementById("exportBtn").disabled = true;
        console.error(error);

        // Re-enable button if something goes wrong
        const button = document.getElementById("scanBtn");
        button.disabled = false;
        button.innerHTML = "Start Scan";

        alert("Something went wrong. Check the browser console (F12).");

    }
    document.getElementById("exportBtn").addEventListener("click", () => {

    window.location.href = "/export";

    });

});
async function loadHistory(){

    const response = await fetch("/history");

    const history = await response.json();

    const list =
        document.getElementById("historyList");

    list.innerHTML = "";

    history.forEach(scan=>{

        list.innerHTML += `

        <div class="history-item">

            <strong>${scan.target}</strong><br>

            Range : ${scan.range}<br>

            Open Ports : ${scan.open_ports}<br>

            Time : ${scan.time}

        </div>

        `;

    });

}
loadHistory();