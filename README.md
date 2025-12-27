# Guftagu-i-Shor (Real-time Chat Application)

Guftagu-i-Shor is a real-time, multi-user chat application built using the MERN stack (MongoDB, Express, React, Node.js) and Socket.io. It provides a seamless, real-time messaging experience with a focus on ease of use and modern real-time architecture.

## Features

- **Real-time Messaging**: Instant message delivery using Socket.io.
- **Multi-user Support**: Multiple users can join and communicate in the same room.
- **Scalable Backend**: Built with Express and Node.js for high performance.
- **Persistent Storage**: MongoDB integration for message storage (with in-memory fallback).
- **Modern UI**: Built with React and optimized for responsiveness and interactivity.

## Technologies Used

- **Frontend**: React, Vite, Socket.io-client, Vanilla CSS.
- **Backend**: Node.js, Express, Socket.io, Mongoose, Dotenv, CORS.
- **Database**: MongoDB (Local or Atlas via `MONGO_URI`).

## Getting Started

### Prerequisites

- Node.js (v18 or higher)
- MongoDB (optional, application will fallback to in-memory storage)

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
   cd client
   npm run dev
   ```

3. Open your browser and navigate to `http://localhost:5173`.

## Verification

To verify the backend connectivity, you can run the provided test script:
```bash
cd server
node test-backend.js
```

## License

This project is licensed under the MIT License.
