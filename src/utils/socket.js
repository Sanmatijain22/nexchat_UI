class SocketManager {
  constructor() {
    this.socket = null;
    this.listeners = new Set();
    this.url = 'ws://localhost:8080/ws/chat';
    this.reconnectTimeout = null;
  }

  connect() {
    if (this.socket && (this.socket.readyState === WebSocket.OPEN || this.socket.readyState === WebSocket.CONNECTING)) {
      return;
    }

    try {
      this.socket = new WebSocket(this.url);

      this.socket.onopen = () => {
        console.log('WS Connected');
        this.notify({ type: 'CONNECT' });
      };

      this.socket.onmessage = (event) => {
        const data = JSON.parse(event.data);
        this.notify(data);
      };

      this.socket.onclose = () => {
        console.log('WS Disconnected');
        this.notify({ type: 'DISCONNECT' });
        this.scheduleReconnect();
      };

      this.socket.onerror = (err) => {
        console.error('WS Error:', err);
      };
    } catch (error) {
      console.error('WS Connection failed:', error);
      this.scheduleReconnect();
    }
  }

  scheduleReconnect() {
    if (this.reconnectTimeout) return;
    this.reconnectTimeout = setTimeout(() => {
      this.reconnectTimeout = null;
      this.connect();
    }, 3000);
  }

  send(data) {
    if (this.socket && this.socket.readyState === WebSocket.OPEN) {
      this.socket.send(JSON.stringify(data));
    } else {
      console.warn('WS not connected, message not sent');
    }
  }

  addListener(callback) {
    this.listeners.add(callback);
  }

  removeListener(callback) {
    this.listeners.delete(callback);
  }

  notify(data) {
    this.listeners.forEach(cb => cb(data));
  }

  disconnect() {
    if (this.socket) {
      this.socket.close();
      this.socket = null;
    }
    if (this.reconnectTimeout) {
      clearTimeout(this.reconnectTimeout);
      this.reconnectTimeout = null;
    }
  }
}

const socketInstance = new SocketManager();
export default socketInstance;
