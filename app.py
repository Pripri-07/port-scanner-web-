import socket
from flask import Flask, render_template, request, jsonify

app = Flask(__name__)
def scan_ports(target, start_port, end_port):

    open_ports = []

    print(f"Scanning {target}")
    print(f"Range {start_port}-{end_port}")

    for port in range(start_port, end_port + 1):

        try:
            sock = socket.socket(socket.AF_INET, socket.SOCK_STREAM)
            sock.settimeout(0.1)

            result = sock.connect_ex((target, port))

            if result == 0:
                print(f"Open: {port}")
                open_ports.append(port)

            sock.close()

        except Exception as e:
            print(f"Port {port}: {e}")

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

        print("Ports parsed")

        open_ports = scan_ports(
            target,
            start_port,
            end_port
        )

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
@app.route("/test")
def test():
    return "Backend works!"

if __name__ == "__main__":
    app.run(debug=True)