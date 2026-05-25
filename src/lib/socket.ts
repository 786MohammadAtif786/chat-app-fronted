

// import { io } from "socket.io-client";

// const socket = io(
//   "http://localhost:5000",
//   {
//     transports: ["websocket"],
//   }
// );

// export default socket;


// lib/socket.ts
import { io } from "socket.io-client";

const socket = io("https://chat-app-backend-1-m5c7.onrender.com", {
  transports: ["websocket"],
  autoConnect: false  // manually connect karenge
});

export const connectSocket = (userId: string) => {
  if (!socket.connected) {
    socket.connect();
  }
  // ✅ Apne room mein join karo
  socket.emit("join", userId);
};

export default socket;