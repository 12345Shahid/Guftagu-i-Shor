# Guftagu-i-Shor (Real-Time MERN Chat App)

Guftagu-i-Shor is a real-time, multi-user chat application built using the MERN stack (MongoDB, Express, React, Node.js) and Socket.io. It provides a seamless, real-time messaging experience with a robust architecture designed for high concurrency and failover resilience.

## 🎯 Purpose
To demonstrate full-stack real-time communication architectures, WebSocket integration (via Socket.io), and resilient database failover strategies within a Node.js/Express environment.

## 📸 Architecture & Workflow

```mermaid
flowchart TD
    subgraph Client [React Frontend]
        UI["Chat Interface (App.jsx)"]
        ClientSocket["Socket.io Client"]
    end
    
    subgraph Server [Express + Node.js]
        Router["Express App"]
        ServerSocket["Socket.io Server (shuni)"]
        Fallback["In-Memory Cache (kothasArray)"]
    end
    
    subgraph Database [MongoDB]
        DB[("MongoDB Instance")]
    end
    
    UI <-->|"Render/Input"| ClientSocket
    ClientSocket -->|"Emit: bolBoltu"| ServerSocket
    ServerSocket -->|"Store Message"| DB
    DB -.->|"If DB Fails"| Fallback
    ServerSocket -->|"Broadcast: shobaiShun"| ClientSocket
```

## ✨ Features

- **Real-Time WebSocket Engine**: Instant message delivery using Socket.io with custom event mappings (`bolBoltu` for sending, `shobaiShun` for receiving).
- **Resilient Database Failover**: The backend seamlessly falls back to an in-memory array (`kothasArray`) to store messages if the MongoDB connection drops, ensuring zero message loss during temporary outages.
- **Multi-User Broadcasting**: Handles concurrent users gracefully, emitting chat events across all connected nodes instantly.
- **Modern React Architecture**: Built with Vite and React hooks (`useState`, `useEffect`) to manage real-time UI state without lag.

> [!NOTE]
> *Code Style Note: You may occasionally notice unconventional or non-English variable naming conventions (e.g., `bolBoltu`, `kotha`, `shuni`) throughout my repositories. This is an intentional stylistic experiment—a personal signature that adds a layer of character to the underlying robust logic.*

## ⚙️ Getting Started

### Prerequisites

- Node.js (v18+)
- MongoDB (Local or Atlas via `MONGO_URI`)

### Installation

1. **Clone the repository**:
   ```bash
   git clone https://github.com/12345Shahid/Guftagu-i-Shor.git
   cd Guftagu-i-Shor
   ```

2. **Setup the Server**:
   ```bash
   cd server
   npm install
   ```

3. **Setup the Client**:
   ```bash
   cd ../client
   npm install
   ```

### Running the Application

1. **Start the Backend Server**:
   ```bash
   cd server
   npm start # or node index.js
   ```

2. **Start the Frontend Client**:
   ```bash
   cd ../client
   npm run dev
   ```

3. Open your browser and navigate to `http://localhost:5173`.

## 📜 License

This project is licensed under the MIT License.
