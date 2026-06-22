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
def init_db():

    conn = sqlite3.connect("scan_history.db")

    cursor = conn.cursor()

    cursor.execute("""

        CREATE TABLE IF NOT EXISTS history (

            id INTEGER PRIMARY KEY AUTOINCREMENT,

            target TEXT,

            port_range TEXT,

            open_ports INTEGER,

            scan_time TEXT

        )

    """)

    conn.commit()

    conn.close()
last_scan = []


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

        return {
            "port": port,
            "service": service
        }

    return None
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

@app.route("/")
def home():
    return render_template("index.html")

@app.route("/scan", methods=["POST"])
def scan():

    print("SCAN ROUTE STARTED")

    data = request.get_json()

    target = data.get("target").strip()
    port_range = data.get("range")

    print("Target:", target)
    print("Range:", port_range)

    try:

        start_port, end_port = map(int, port_range.split("-"))
        if start_port < 1 or end_port > 65535:
            return jsonify({
                "success": False,
                "error": "Ports must be between 1 and 1024"
            })

        if start_port > end_port:
            return jsonify({
                "success": False,
                "error": "Starting port cannot be greater than ending port."
            })

        global last_scan
        open_ports = scan_ports(
            target,
            start_port,
            end_port
        )
        last_scan=open_ports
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

        )

        )

        conn.commit()

        conn.close()
        print("Scan finished")

        return jsonify({
            "success": True,
            "open_ports": open_ports
        })
    except Exception as e:

        print("ERROR:", e)

        return jsonify({
            "success": False,
            "error": str(e)
        })
@app.route("/export")
def export_csv():

    output = io.StringIO()

    writer = csv.writer(output)

    writer.writerow(["Port", "Service", "Status"])

    for item in last_scan:

        writer.writerow([
            item["port"],
            item["service"].upper(),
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
@app.route("/test")
def test():
    return "Backend works!"
@app.route("/history")
def history():

    conn = sqlite3.connect("scan_history.db")

    cursor = conn.cursor()

    cursor.execute("""

        SELECT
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

            "target": row[0],

            "range": row[1],

            "open_ports": row[2],

            "time": row[3]

        })

    return jsonify(history)
if __name__ == "__main__":

    init_db()

    app.run(debug=True)