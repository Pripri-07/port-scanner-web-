# 🔍 Port Scanner Web Application

A web-based **Port Scanner** built using **Python, Flask, HTML, CSS, and JavaScript**. The application allows users to scan a target IP address or domain across a custom range of ports and displays the results through an interactive cybersecurity-themed dashboard.

---

# 📖 Overview

This project demonstrates the fundamentals of **network reconnaissance**, **socket programming**, and **client-server communication** by integrating a Flask backend with a responsive web interface.

Users can enter a target host and a port range, initiate a scan, and receive real-time results along with useful scan statistics.

---

# ✨ Features

* 🔍 Scan IP addresses and domain names
* 🌐 Web-based interface built with Flask
* 🎯 Custom port range scanning
* 📊 Live Scan Statistics Dashboard

  * Target Host
  * Ports Scanned
  * Open Ports Found
  * Total Scan Duration
* ⏳ Loading indicator during scanning
* 🚫 Scan button disabled while scanning to prevent duplicate requests
* 📋 Dynamic results table
* ⚠️ Error handling for invalid hosts and scan failures
* 💻 Responsive dashboard design

---

# 🛠️ Tech Stack

## Frontend

* HTML5
* CSS3
* JavaScript (Fetch API)

## Backend

* Python
* Flask

## Networking

* Python Socket Library

---

# 📂 Project Structure

```text
port-scanner-web/
│
├── app.py                 # Flask backend and socket scanner
│
├── templates/
│   └── index.html         # Main webpage
│
├── static/
│   ├── style.css          # Dashboard styling
│   └── script.js          # Frontend logic
│
└── README.md
```

---

# ⚙️ Installation

### Clone the repository

```bash
git clone <repository-url>
cd port-scanner-web
```

### Install Flask

```bash
pip install flask
```

### Run the application

```bash
python app.py
```

### Open in your browser

```text
http://127.0.0.1:5000
```

---

# 🚀 Usage

1. Enter a target IP address or domain.
2. Specify the desired port range.
3. Click **Start Scan**.
4. Wait for the scan to complete.
5. View:

   * Open ports
   * Scan duration
   * Number of ports scanned
   * Total open ports

---

# 🖥️ Current Dashboard

The application currently includes:

* Modern dashboard layout
* Loading animation during scans
* Scan statistics cards
* Dynamic results table
* Responsive design

---

# ⚙️ How It Works

1. The user enters a target host and port range.
2. JavaScript sends the request to the Flask backend using the Fetch API.
3. Flask receives the request and invokes the Python socket scanner.
4. Each port within the specified range is checked for TCP connectivity.
5. Open ports are collected.
6. Flask returns the results as JSON.
7. JavaScript updates:

   * Statistics Dashboard
   * Scan Results Table
   * Loading State

---

# 📚 Concepts Demonstrated

* Socket Programming
* TCP Port Scanning
* Flask Web Framework
* REST-style API Communication
* DOM Manipulation
* Fetch API
* JSON Data Exchange
* Client-Server Architecture
* Responsive Web Design

---

# 🔮 Future Enhancements

The following features are planned for future releases:

## 🚀 Networking

* Multithreaded port scanning for significantly faster scans
* Banner grabbing
* Operating system fingerprinting
* Host discovery (Ping Sweep)
* CIDR/network range scanning
* UDP port scanning
* IPv6 support


---

## 📊 Dashboard

* Progress bar during scanning
* Live scanning progress
* Dark/Light mode toggle
* Interactive charts
* Filter open ports by service
* Search functionality

---

## 📁 Reporting

* Export scan results to CSV
* Export scan reports to PDF
* Save previous scan history
* Downloadable reports

---

## 💾 Database

* SQLite integration
* Persistent scan history
* Recently scanned hosts
* Favorite targets

---

## 🔐 Security

* User authentication
* Scan logging
* Rate limiting
* Scan authorization
* Audit trail

---

# ⚠️ Disclaimer

This project is intended **solely for educational purposes**.

Only scan systems, devices, or networks that you own or have explicit permission to test. Unauthorized scanning may violate organizational policies or applicable laws.

---

# 👩‍💻 Author

Developed as a cybersecurity learning project to strengthen practical knowledge of:

* Python
* Flask
* Socket Programming
* Networking
* Web Development
* Cybersecurity Fundamentals
