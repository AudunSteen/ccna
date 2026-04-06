from flask import Flask, render_template, jsonify
import random
import time

app = Flask(__name__)

def simulate_raspberry_pi_network():
    """
    Helper function to simulate Raspberry Pi network data.
    Randomly simulates online/offline status and latency.
    """
    # 85% chance the host is online
    is_online = random.random() < 0.85
    
    # Simulate latency (in milliseconds)
    if is_online:
        latency = round(random.uniform(10, 150), 2)  # 10-150ms when online
    else:
        latency = None
    
    # Simulate port availability
    ssh_port_22 = is_online and random.random() < 0.9
    http_port_80 = is_online and random.random() < 0.7
    
    # Create details string
    if is_online:
        details = f"Host is responding. Response time: {latency}ms"
    else:
        details = "Host is offline or unreachable"
    
    return {
        "host": "192.168.1.100",
        "online": is_online,
        "latency": latency,
        "ssh_port_22": ssh_port_22,
        "http_port_80": http_port_80,
        "details": details
    }


@app.route("/")
def index():
    """Render the main page"""
    return render_template("index.html")


@app.route("/status")
def status():
    """Return Raspberry Pi network status as JSON"""
    data = simulate_raspberry_pi_network()
    return jsonify(data)


if __name__ == "__main__":
    app.run(debug=True, host="0.0.0.0", port=5000)