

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

const socket = io("http://localhost:5000", {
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