// Function to fetch and display network status
async function fetchStatus() {
    const statusContent = document.getElementById('status-content');
    
    try {
        statusContent.innerHTML = '<p class="loading">Loading network data...</p>';
        
        const response = await fetch('/status');
        const data = await response.json();
        
        // Determine status color and text
        const statusClass = data.online ? 'online' : 'offline';
        const statusText = data.online ? '🟢 ONLINE' : '🔴 OFFLINE';
        
        // Build the status HTML
        const statusHTML = `
            <div class="status-item">
                <span class="status-label">Host:</span>
                <span class="status-value">${data.host}</span>
            </div>
            <div class="status-item">
                <span class="status-label">Status:</span>
                <span class="status-value ${statusClass}">${statusText}</span>
            </div>
            <div class="status-item">
                <span class="status-label">Latency:</span>
                <span class="status-value">${data.latency} ms</span>
            </div>
            <div class="status-item">
                <span class="status-label">SSH Port (22):</span>
                <span class="status-value ${data.ssh_port_22 ? 'online' : 'offline'}">
                    ${data.ssh_port_22 ? '✓ Open' : '✗ Closed'}
                </span>
            </div>
            <div class="status-item">
                <span class="status-label">HTTP Port (80):</span>
                <span class="status-value ${data.http_port_80 ? 'online' : 'offline'}">
                    ${data.http_port_80 ? '✓ Open' : '✗ Closed'}
                </span>
            </div>
            <div class="status-item">
                <span class="status-label">Details:</span>
                <span class="status-value">${data.details}</span>
            </div>
            <div class="status-item">
                <span class="status-label">Last Updated:</span>
                <span class="status-value">${new Date().toLocaleTimeString()}</span>
            </div>
        `;
        
        statusContent.innerHTML = statusHTML;
    } catch (error) {
        statusContent.innerHTML = `
            <p style="color: #e74c3c; text-align: center;">
                Error loading status: ${error.message}
            </p>
        `;
        console.error('Error:', error);
    }
}

// Event listeners
document.getElementById('refresh-btn').addEventListener('click', fetchStatus);

// Load status on page load
document.addEventListener('DOMContentLoaded', fetchStatus);

// Optional: Auto-refresh every 30 seconds
setInterval(fetchStatus, 30000);