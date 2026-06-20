# 🔍 Port Scanner Web Application

A modern **web-based Port Scanner** built with **Python, Flask, HTML, CSS, and JavaScript**. The application enables users to scan a target IP address or domain across a custom range of ports, displaying real-time scan statistics and results through an intuitive cybersecurity-themed dashboard.

---

## 📖 Overview

This project was developed to demonstrate the fundamentals of:

- Socket Programming
- TCP Port Scanning
- Client-Server Communication
- Flask Web Development
- JavaScript Fetch API
- Responsive UI Design

The application allows users to perform customizable TCP port scans while providing scan statistics, loading indicators, progress visualization, and dynamic results.

---

## ✨ Features

### 🔍 Port Scanning
- Scan IP addresses or domain names
- Custom port range selection
- Socket-based TCP scanning
- JSON API communication between frontend and backend

### 📊 Dashboard
- Target Host
- Ports Scanned
- Open Ports Found
- Total Scan Duration

### ⚡ User Experience
- Loading animation while scanning
- Progress bar during scan
- Scan button disabled during execution
- Dynamic scan results table
- Responsive dashboard layout
- Professional cybersecurity-inspired interface

### ✅ Validation
- Empty input validation
- Port range validation
- Invalid format detection
- Port limit validation (1–65535)
- User-friendly error messages

### 🛡️ Error Handling
- Invalid host detection
- Backend exception handling
- Frontend validation
- Graceful error reporting

---

# 🛠 Tech Stack

## Frontend

- HTML5
- CSS3
- JavaScript (ES6)
- Fetch API

## Backend

- Python
- Flask

## Networking

- Python Socket Library

---

# 📂 Project Structure

```
port-scanner-web/
│
├── app.py                  # Flask backend
│
├── templates/
│   └── index.html          # Main webpage
│
├── static/
│   ├── style.css           # UI styling
│   └── script.js           # Frontend logic
│
└── README.md
```

---

# 🚀 Installation

### Clone Repository

```bash
git clone <repository-url>
cd port-scanner-web
```

### Install Dependencies

```bash
pip install flask
```

### Run Application

```bash
python app.py
```

### Open Browser

```
http://127.0.0.1:5000
```

---

# 💻 Usage

1. Enter a target IP address or domain.
2. Specify a port range (Example: `1-1000`)
3. Click **Start Scan**.
4. View:
   - Open ports
   - Scan statistics
   - Progress bar
   - Scan duration

---

# ⚙️ How It Works

1. User enters the target host and port range.
2. JavaScript validates the inputs.
3. A POST request is sent to the Flask backend.
4. Flask parses the request.
5. Python sockets attempt TCP connections for each port.
6. Open ports are collected.
7. Results are returned as JSON.
8. JavaScript updates:
   - Statistics Dashboard
   - Progress Bar
   - Scan Results Table
   - Loading State

---

# 📚 Concepts Demonstrated

- Socket Programming
- TCP Networking
- Flask Framework
- REST-style API Communication
- DOM Manipulation
- Fetch API
- JSON Data Exchange
- Client-Server Architecture
- Input Validation
- Responsive Web Design

---

# 📸 Current Features

✔ Web Interface

✔ TCP Port Scanner

✔ Custom Port Range

✔ Live Statistics Dashboard

✔ Loading Animation

✔ Progress Bar

✔ Input Validation

✔ Error Handling

✔ Responsive Design

---

# 🔮 Future Enhancements

## 🚀 Performance

- [ ] Multithreaded port scanning
- [ ] Adjustable scan timeout
- [ ] Parallel scanning optimization

---

## 🌐 Networking

- [ ] Service Detection (HTTP, HTTPS, SSH, FTP, SMTP...)
- [ ] Banner Grabbing
- [ ] Host Discovery (Ping Sweep)
- [ ] CIDR / Network Range Scanning
- [ ] UDP Port Scanning
- [ ] IPv6 Support

---

## 📊 Dashboard

- [ ] Live progress updates from backend
- [ ] Interactive charts
- [ ] Dark / Light mode
- [ ] Animated scan cards
- [ ] Filter by service
- [ ] Search results

---

## 📁 Reports

- [ ] Export to CSV
- [ ] Export to PDF
- [ ] Download scan reports

---

## 💾 Database

- [ ] SQLite integration
- [ ] Scan history
- [ ] Favorite targets
- [ ] Recently scanned hosts

---

## 🔐 Security

- [ ] User authentication
- [ ] Scan logging
- [ ] Role-based access
- [ ] Rate limiting

---

# ⚠ Disclaimer

This project is intended **solely for educational purposes**.

Only scan systems, networks, or hosts that you own or have explicit authorization to test. Unauthorized scanning may violate organizational policies or applicable laws.

---

# 👩‍💻 Author

Developed as a hands-on cybersecurity project to strengthen practical knowledge of:

- Python
- Flask
- Socket Programming
- Networking
- Web Development
- Cybersecurity Fundamentals

---

# ⭐ Future Goal

The long-term goal of this project is to evolve it into a lightweight network reconnaissance tool featuring:

- High-speed multithreaded scanning
- Service identification
- Banner grabbing
- Exportable reports
- Persistent scan history
- Professional cybersecurity dashboard

This project serves as a practical learning platform for understanding networking concepts, secure software development, and web application architecture.