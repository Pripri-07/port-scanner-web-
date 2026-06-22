# 🔍 Port Scanner Web Application

A modern **Web-Based Port Scanner** built using **Python, Flask, HTML, CSS, JavaScript, and SQLite**. The application scans a target IP address or domain over a custom port range and presents the results through an interactive cybersecurity-inspired dashboard.

The project demonstrates networking fundamentals, socket programming, multithreading, web development, and basic network reconnaissance techniques.

---

# 📖 Overview

This project was developed as a cybersecurity learning project to understand:

- Socket Programming
- TCP Port Scanning
- Multithreading
- Service Detection
- Client-Server Architecture
- Flask Web Development
- SQLite Database Integration
- JavaScript Fetch API
- Responsive Dashboard Design

---

# ✨ Features

## 🔍 Port Scanning

- Scan IP addresses or domain names
- Custom port range selection
- Fast multithreaded TCP scanning
- Socket-based connection testing

---

## ⚡ Performance

- Multithreaded scanning using `ThreadPoolExecutor`
- Faster scans compared to sequential scanning
- Configurable socket timeout

---

## 🌐 Service Detection

Automatically detects the standard service associated with an open port.

Example:

| Port | Service |
|------|---------|
| 22 | SSH |
| 80 | HTTP |
| 443 | HTTPS |

---

## 📊 Statistics Dashboard

Displays live scan statistics:

- Target Host
- Ports Scanned
- Open Ports Found
- Total Scan Duration

---

## 📁 Export Results

Export the latest scan results as a CSV report.

Example:

```csv
Port,Service,Status
22,SSH,OPEN
80,HTTP,OPEN
```

---

## 🕒 Scan History

Stores previous scans using **SQLite**.

Each history entry includes:

- Target
- Port Range
- Number of Open Ports
- Scan Time

History remains available even after restarting the application.

---

## ⚡ User Experience

- Loading animation
- Animated progress bar
- Responsive dashboard
- Dynamic results table
- Export button
- Automatic scan history updates

---

## ✅ Input Validation

- Empty field validation
- Port range format validation
- Valid port number checks
- Port range ordering validation

---

## 🛡 Error Handling

- Invalid host detection
- Backend exception handling
- Frontend validation
- Friendly error messages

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

## Database

- SQLite3

---

# 📂 Project Structure

```
port-scanner-web/
│
├── app.py
├── scan_history.db
│
├── templates/
│   └── index.html
│
├── static/
│   ├── style.css
│   └── script.js
│
├── README.md
│
└── requirements.txt
```

---

# 🚀 Installation

## Clone Repository

```bash
git clone <repository-url>
cd port-scanner-web
```

---

## Install Dependencies

```bash
pip install flask
```

---

## Run Application

```bash
python app.py
```

---

## Open Browser

```
http://127.0.0.1:5000
```

---

# 💻 Usage

1. Enter a target IP address or domain.
2. Specify a port range.
3. Click **Start Scan**.
4. Monitor scan progress.
5. View:
   - Open ports
   - Detected services
   - Scan statistics
6. Export the results as CSV.
7. Review previous scans in the history section.

---

# ⚙️ Application Workflow

```
User Input
      │
      ▼
JavaScript Validation
      │
      ▼
Flask Backend
      │
      ▼
Multithreaded Port Scan
      │
      ▼
Service Detection
      │
      ▼

SQLite Storage
      │
      ▼
JSON Response
      │
      ▼
Dashboard Update
      │
      ├── Statistics
      ├── Progress Bar
      ├── Results Table
      ├── Scan History
      └── CSV Export
```

---

# 📚 Concepts Demonstrated

- Socket Programming
- TCP Networking
- Multithreading
- ThreadPoolExecutor
- Flask
- REST APIs
- JSON Communication
- SQLite Database
- Client-Server Architecture
- DOM Manipulation
- Fetch API
- Responsive Web Design
- Service Detection

---

# 📸 Current Features

- ✅ Responsive Web UI
- ✅ TCP Port Scanner
- ✅ Multithreaded Scanning
- ✅ Service Detection
- ✅ Scan Statistics Dashboard
- ✅ Progress Bar
- ✅ Loading Animation
- ✅ Input Validation
- ✅ Error Handling
- ✅ Export Results (CSV)
- ✅ SQLite Scan History

---

# 🔮 Future Enhancements

## 🚀 Networking

- [ ] UDP Port Scanning
- [ ] ICMP Ping Sweep
- [ ] CIDR / Network Range Scanning
- [ ] IPv6 Support
- [ ] OS Fingerprinting

---

## 📊 Dashboard

- [ ] Interactive charts
- [ ] Search scan history
- [ ] Filter results
- [ ] Sort by service or port
- [ ] Scan summary cards

---

## 📄 Reports

- [ ] PDF Export
- [ ] HTML Report Generation
- [ ] Scheduled Reports

---

## 🔐 Security

- [ ] User Authentication
- [ ] Login System
- [ ] Scan Permissions
- [ ] Rate Limiting

---

## ☁ Deployment

- [ ] Docker Support
- [ ] Render Deployment
- [ ] Railway Deployment
- [ ] Nginx + Gunicorn

---

# ⚠ Disclaimer

This project is intended **solely for educational and authorized security testing purposes**.

Only scan systems, networks, or hosts that you own or have explicit permission to test. Unauthorized network scanning may violate organizational policies or applicable laws.

---

# 👩‍💻 Author

Developed as a hands-on cybersecurity project to strengthen practical knowledge in:

- Python
- Flask
- Socket Programming
- Networking
- Multithreading
- SQLite
- Cybersecurity Fundamentals
- Web Development

---

# 🎯 Project Progress

Current Completion:

**≈ 85%**

Implemented:

- ✔ Multithreaded TCP Port Scanner
- ✔ Service Detection
- ✔ SQLite Scan History
- ✔ CSV Export
- ✔ Progress Dashboard
- ✔ Loading Animation
- ✔ Input Validation
- ✔ Responsive UI

Upcoming Features:

- UDP Scanning
- Network Scanner (CIDR)
- OS Fingerprinting
- PDF Reports
- Authentication
- Deployment

---

# ⭐ Future Vision

The long-term goal of this project is to evolve into a lightweight network reconnaissance platform featuring:

- High-speed multithreaded scanning
- Service detection
- Persistent scan history
- Professional reporting
- Advanced network discovery
- Modern cybersecurity dashboard

This project serves as a practical platform for learning secure software development, networking, and cybersecurity concepts.