import socket
import csv
import io
import sqlite3

from concurrent.futures import ThreadPoolExecutor
from datetime import datetime

from flask import (
    Flask,
    render_template,
    request,
    jsonify,
    send_file
)

app = Flask(__name__)

last_scan = []


# -------------------------------
# Database
# -------------------------------

def init_db():

    conn = sqlite3.connect("scan_history.db")
    cursor = conn.cursor()

    cursor.execute("""

        CREATE TABLE IF NOT EXISTS history(

            id INTEGER PRIMARY KEY AUTOINCREMENT,

            target TEXT,

            port_range TEXT,

            open_ports INTEGER,

            scan_time TEXT

        )

    """)

    conn.commit()
    conn.close()


# -------------------------------
# Banner Grabbing
# -------------------------------

def grab_banner(target, port):

    try:

        sock = socket.socket(socket.AF_INET, socket.SOCK_STREAM)

        sock.settimeout(1)

        sock.connect((target, port))

        try:
            sock.send(b"HEAD / HTTP/1.0\r\n\r\n")
        except:
            pass

        banner = sock.recv(1024).decode(errors="ignore").strip()

        sock.close()

        if banner == "":
            banner = "Unavailable"

        return banner

    except:

        return "Unavailable"


# -------------------------------
# Scan One Port
# -------------------------------

def scan_single_port(target, port):

    sock = socket.socket(socket.AF_INET, socket.SOCK_STREAM)

    sock.settimeout(0.2)

    result = sock.connect_ex((target, port))

    sock.close()

    if result == 0:

        try:

            service = socket.getservbyport(port)

        except OSError:

            service = "Unknown"

        banner = grab_banner(target, port)

        return {

            "port": port,

            "service": service,

            "banner": banner

        }

    return None


# -------------------------------
# Scan Multiple Ports
# -------------------------------

def scan_ports(target, start_port, end_port):

    open_ports = []

    ports = range(start_port, end_port + 1)

    with ThreadPoolExecutor(max_workers=20) as executor:

        results = executor.map(

            lambda port: scan_single_port(target, port),

            ports

        )

    for result in results:

        if result is not None:

            open_ports.append(result)

    return open_ports


# -------------------------------
# Home Page
# -------------------------------

@app.route("/")
def home():

    return render_template("index.html")


# -------------------------------
# Scan API
# -------------------------------

@app.route("/scan", methods=["POST"])
def scan():

    global last_scan

    data = request.get_json()

    target = data.get("target").strip()

    port_range = data.get("range")

    try:

        start_port, end_port = map(int, port_range.split("-"))

        if start_port < 1 or end_port > 65535:

            return jsonify({

                "success": False,

                "error": "Ports must be between 1 and 65535."

            })

        if start_port > end_port:

            return jsonify({

                "success": False,

                "error": "Starting port cannot be greater than ending port."

            })

        open_ports = scan_ports(

            target,

            start_port,

            end_port

        )

        last_scan = open_ports

        conn = sqlite3.connect("scan_history.db")

        cursor = conn.cursor()

        cursor.execute("""

            INSERT INTO history
            (target, port_range, open_ports, scan_time)

            VALUES (?, ?, ?, ?)

        """,

        (

            target,

            port_range,

            len(open_ports),

            datetime.now().strftime("%H:%M:%S")

        ))

        conn.commit()

        conn.close()

        return jsonify({

            "success": True,

            "open_ports": open_ports

        })

    except Exception as e:

        return jsonify({

            "success": False,

            "error": str(e)

        })
# -------------------------------
# Export Scan Results as CSV
# -------------------------------

@app.route("/export")
def export_csv():

    output = io.StringIO()

    writer = csv.writer(output)

    writer.writerow([

        "Port",

        "Service",

        "Banner",

        "Status"

    ])

    for item in last_scan:

        writer.writerow([

            item["port"],

            item["service"],

            item["banner"],

            "OPEN"

        ])

    memory = io.BytesIO()

    memory.write(output.getvalue().encode("utf-8"))

    memory.seek(0)

    output.close()

    return send_file(

        memory,

        mimetype="text/csv",

        as_attachment=True,

        download_name="scan_results.csv"

    )


# -------------------------------
# Scan History
# -------------------------------
@app.route("/history")
def history():

    conn = sqlite3.connect("scan_history.db")
    cursor = conn.cursor()

    cursor.execute("""
        SELECT
            id,
            target,
            port_range,
            open_ports,
            scan_time
        FROM history
        ORDER BY id DESC
    """)

    rows = cursor.fetchall()
    conn.close()

    history = []

    for row in rows:
        history.append({
            "id": row[0],
            "target": row[1],
            "range": row[2],
            "open_ports": row[3],
            "time": row[4]
        })

    return jsonify(history)

# -------------------------------
# Clear Scan History
# -------------------------------
@app.route("/clear_history", methods=["POST"])
def clear_history():

    conn = sqlite3.connect("scan_history.db")

    cursor = conn.cursor()

    cursor.execute("DELETE FROM history")

    conn.commit()

    conn.close()

    return jsonify({
        "success": True
    })

# -------------------------------
# Delete Scan History
# -------------------------------

@app.route("/delete_history", methods=["POST"])
def delete_history():

    data = request.get_json()

    ids = data.get("ids", [])

    conn = sqlite3.connect("scan_history.db")
    cursor = conn.cursor()

    for record_id in ids:

        cursor.execute(
            "DELETE FROM history WHERE id = ?",
            (record_id,)
        )

    conn.commit()
    conn.close()

    return jsonify({
        "success": True
    })

# -------------------------------
# Analysis Dashboard
# -------------------------------

@app.route("/analytics")
def analytics():

    conn = sqlite3.connect("scan_history.db")
    cursor = conn.cursor()

    # Total scans
    cursor.execute("SELECT COUNT(*) FROM history")
    total_scans = cursor.fetchone()[0]

    # Unique hosts scanned
    cursor.execute("SELECT COUNT(DISTINCT target) FROM history")
    unique_hosts = cursor.fetchone()[0]

    # Total open ports found
    cursor.execute("SELECT SUM(open_ports) FROM history")
    total_open_ports = cursor.fetchone()[0]

    if total_open_ports is None:
        total_open_ports = 0

    # Average open ports per scan
    if total_scans == 0:
        average_open_ports = 0
    else:
        average_open_ports = round(total_open_ports / total_scans, 2)

    conn.close()

    return jsonify({

        "total_scans": total_scans,

        "unique_hosts": unique_hosts,

        "total_open_ports": total_open_ports,

        "average_open_ports": average_open_ports

    })

# -------------------------------
# Backend Test Route
# -------------------------------

@app.route("/test")
def test():

    return "Backend works!"


# -------------------------------
# Start Application
# -------------------------------

if __name__ == "__main__":

    init_db()

    app.run(
        debug=True,
        threaded=True
    )