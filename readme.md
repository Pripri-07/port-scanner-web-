# 🛡️ Port Scanner Web Application

A modern web-based **Port Scanner** built using **Python, Flask, HTML, CSS, and JavaScript**. The application allows users to scan a target IP address or domain for open TCP ports, identify common services, perform banner grabbing, export scan results, and maintain a searchable scan history.

Designed with a clean, responsive interface and real-time feedback, the project demonstrates both networking fundamentals and full-stack web development.

---

# 📌 Features

### 🔍 Port Scanning

* Scan a custom range of TCP ports.
* Supports both IP addresses and domain names.
* Multi-threaded scanning for improved performance.

### 📡 Service Detection

* Identifies common services using port numbers.
* Displays the detected service for every open port.

### 🏷 Banner Grabbing

* Attempts to retrieve banners from open services.
* Helps identify running software or server information.

### 📊 Statistics Dashboard

Displays:

* Target Host
* Total Ports Scanned
* Open Ports Found
* Scan Duration

### 📈 Progress Indicator

* Live scanning progress bar.
* Real-time scan status updates.

### 📄 Export Results

* Export the latest scan as a CSV file.

### 🕒 Scan History

* Stores previous scans using SQLite.
* Displays:

  * Target
  * Port Range
  * Number of Open Ports
  * Scan Time

### 🗑 History Management

* Delete selected scan history entries.
* Clear all scan history.
* Confirmation prompts before deletion.

### 🔔 Toast Notifications

* Success and error notifications.
* Modern replacement for browser alert boxes.

### 🎨 Modern User Interface

* Responsive layout
* Animated buttons
* Interactive dashboard
* Hover effects
* Dark cybersecurity-inspired theme

---

# 🛠 Technology Stack

## Backend

* Python 3
* Flask
* SQLite3
* Socket Programming
* ThreadPoolExecutor

## Frontend

* HTML5
* CSS3
* JavaScript (ES6)

---

# 📂 Project Structure

```
PortScanner/
│
├── app.py
├── scan_history.db
|
│
├── templates/
│   └── index.html
│
├── static/
│   ├── style.css
│   └── script.js
│
└── README.md
```

---

# 🚀 Installation

## Clone the repository

```bash
git clone <repository-url>
```

## Navigate into the project

```bash
cd PortScanner
```

## Create a virtual environment (Optional)

Windows

```bash
python -m venv venv
venv\Scripts\activate
```

Linux / macOS

```bash
python3 -m venv venv
source venv/bin/activate
```

## Install dependencies

```bash
pip install flask
```

or

```bash
pip install -r requirements.txt
```

---

# ▶ Running the Application

Start the Flask server:

```bash
python app.py
```

Open your browser:

```
http://127.0.0.1:5000
```

---

# 📷 Application Workflow

1. Enter a target IP address or domain.
2. Specify the port range.
3. Click **Start Scan**.
4. View:

   * Open ports
   * Service names
   * Banner information
5. Export results as CSV.
6. View previous scans in Scan History.
7. Delete selected history or clear all records.

---

# 📊 Current Features

* ✅ Multi-threaded TCP Port Scanning
* ✅ Banner Grabbing
* ✅ Service Detection
* ✅ CSV Export
* ✅ SQLite Scan History
* ✅ Delete Selected History
* ✅ Clear All History
* ✅ Dashboard Statistics
* ✅ Progress Bar
* ✅ Toast Notifications
* ✅ Responsive UI

---

# 🔮 Future Enhancements

* UDP Port Scanning
* OS Fingerprinting
* Host Discovery (Ping Sweep)
* Network Range Scanning
* Service Version Detection
* Scan Scheduling
* User Authentication
* Scan Reports in PDF
* Dark/Light Theme Toggle
* Docker Deployment

---

# 📚 Learning Outcomes

This project demonstrates knowledge of:

* TCP/IP Networking
* Socket Programming
* Concurrent Programming
* Flask Web Development
* REST API Design
* SQLite Database Operations
* JavaScript DOM Manipulation
* Responsive Web Design
* Frontend–Backend Integration

---

# 📄 License

This project is developed for educational and learning purposes.
Feel free to modify and extend it for personal use.

---

# 👩‍💻 Author

**Priyanshi**

Cybersecurity & Software Development Enthusiast

2026
