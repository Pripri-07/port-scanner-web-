# 🔍 Port Scanner Web Application

A simple web-based Port Scanner built using **Python, Flask, HTML, CSS, and JavaScript**. The application allows users to scan a target host (IP address or domain name) across a specified range of ports and identify open ports in real time through a user-friendly web interface.

---

## 📌 Features

* Web-based interface for port scanning
* Scan IP addresses and domain names
* Custom port range selection
* Real-time communication between frontend and backend
* Displays open ports in a results table
* Error handling for invalid targets and scan failures
* Built using Python socket programming

---

## 🛠️ Tech Stack

### Frontend

* HTML5
* CSS3
* JavaScript (Fetch API)

### Backend

* Python
* Flask

### Networking

* Python Socket Library

---

## 📂 Project Structure

```text
port-scanner-web/
│
├── app.py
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

## ⚙️ Installation

### 1. Clone the Repository

```bash
git clone <repository-url>
cd port-scanner-web
```

### 2. Install Dependencies

```bash
pip install flask
```

### 3. Run the Application

```bash
python app.py
```

### 4. Open in Browser

```text
http://127.0.0.1:5000
```

---

## 🚀 Usage

1. Enter a target IP address or domain name.
2. Specify the port range to scan.
3. Click **Start Scan**.
4. View the open ports displayed in the results table.

### Example

```text
Target: google.com
Port Range: 1-100
```

---

## 🔧 How It Works

1. User enters a target and port range.
2. JavaScript sends the data to the Flask backend using the Fetch API.
3. Flask processes the request and invokes the port scanning function.
4. Python sockets attempt TCP connections on each port.
5. Open ports are identified and returned as JSON.
6. Results are displayed dynamically on the webpage.

---

## 📖 Learning Objectives

This project demonstrates:

* Client-server communication
* REST-style API interaction
* Flask web development
* Socket programming
* Frontend-backend integration
* Cybersecurity fundamentals
* Network reconnaissance concepts

---

## ⚠️ Disclaimer

This project is intended for educational and learning purposes only.

Only scan systems, networks, and hosts that you own or have explicit authorization to test. Unauthorized port scanning may violate organizational policies or local laws.

---

# 🔮 Future Enhancements

The following features are planned for future versions:

### 1. Multithreaded Port Scanning

* Scan multiple ports simultaneously
* Significantly improve scan speed and performance

### 2. Service Detection

Display common services associated with open ports.

Example:

| Port | Service | Status |
| ---- | ------- | ------ |
| 80   | HTTP    | Open   |
| 443  | HTTPS   | Open   |
| 22   | SSH     | Open   |

---

### 3. Progress Indicator

* Real-time scan progress bar
* Visual feedback during long scans

---

### 4. Loading Animation

* Scanning status indicator
* Improved user experience

---

### 5. Export Results

* Download scan results as CSV files
* Export reports for documentation

---

### 6. Scan Statistics

Display:

* Total ports scanned
* Number of open ports
* Scan duration
* Target information

---

### 7. Scan History

Store previous scans for review and comparison.

---

### 8. Database Integration

* SQLite support
* Persistent storage of scan results

---

### 9. Enhanced Dashboard UI

* Professional cybersecurity-themed interface
* Dark mode support
* Improved data visualization

---

### 10. Advanced Scanning Features

* Banner grabbing
* Host discovery
* Network range scanning
* Service fingerprinting

---

## 👨‍💻 Author

Developed as a cybersecurity and networking learning project to understand socket programming, Flask development, and web-based security tools.
