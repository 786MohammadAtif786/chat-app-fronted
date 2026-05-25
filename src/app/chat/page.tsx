
// "use client";

// import { useEffect, useRef, useState } from "react";
// import { useRouter } from "next/navigation";
// import api from "@/lib/axios";
// import { useServiceWorker } from "@/lib/userServiceWorker";
// import socket, { connectSocket } from "@/lib/socket";

// interface User {
//   _id: string;
//   name: string;
//   email: string;
// }

// interface Message {
//   _id: string;
//   sender: any;
//   receiver: any;
//   text: string;
//   seen: boolean;
//   createdAt: string;
// }

// export default function ChatPage() {
//   const router = useRouter();
//   const messagesEndRef = useRef<HTMLDivElement>(null);
//   const [users, setUsers] = useState<User[]>([]);
//   const [messages, setMessages] = useState<Message[]>([]);
//   const [selectedUser, setSelectedUser] = useState<User | null>(null);
//   const [message, setMessage] = useState("");
//   const [onlineUsers, setOnlineUsers] = useState<string[]>([]);
//   const [currentUser, setCurrentUser] = useState<any>(null);

//   const token =
//     typeof window !== "undefined" ? localStorage.getItem("token") : null;

//   const { notifyServiceWorker } = useServiceWorker();

//   // CURRENT USER
//   useEffect(() => {
//     const user = localStorage.getItem("user");
//     if (!user) {
//       router.push("/login");
//       return;
//     }
//     setCurrentUser(JSON.parse(user));
//   }, []);

//   // SOCKET CONNECT + new-message listener
//   // ✅ Sirf YEH ek listener notification handle karega
//   useEffect(() => {
//     const user = JSON.parse(localStorage.getItem("user") || "{}");
//     if (!user?.id) return;

//     connectSocket(user.id);

//     socket.on("new-message", ({ message, senderId, senderName }) => {
//       // Self notification block
//       if (senderId === user.id) return;

//       setMessages((prev) => [...prev, message]);

//       // Tab focus nahi hai — notification dikhao
//       if (!document.hasFocus()) {
//         notifyServiceWorker({ senderName, text: message.text, senderId });
//       }
//     });

//     return () => {
//       socket.off("new-message");
//     };
//   }, []);

//   // ✅ FCM TOKEN save
//   useEffect(() => {
//     if (!currentUser || !token) return;

//     const saveFCMToken = async () => {
//       try {
//         const { getFCMToken } = await import("@/lib/getFCMToken");
//         const fcmToken = await getFCMToken();
//         if (!fcmToken) return;

//         await api.post(
//           "/auth/fcm-token",
//           { fcmToken },
//           { headers: { Authorization: token } }
//         );
//         console.log("[FCM] Token saved to backend");
//       } catch (err) {
//         console.error("[FCM] Save error:", err);
//       }
//     };

//     saveFCMToken();
//   }, [currentUser]);

//   // ✅ FCM onMessage — INTENTIONALLY REMOVED
//   // Reason: sw.js onBackgroundMessage already handle karta hai tab closed hone pe
//   // onMessage yahan rakhne se DUPLICATE notification aata tha
//   // Socket "new-message" se sab handle ho raha hai jab tab open ho

//   // SOCKET JOIN
//   useEffect(() => {
//     if (currentUser?.id) {
//       socket.emit("join", currentUser.id);
//     }
//   }, [currentUser]);

//   // FETCH USERS
//   const fetchUsers = async () => {
//     try {
//       const res = await api.get("/auth", {
//         headers: { Authorization: token },
//       });
//       setUsers(res.data.users.filter((u: User) => u._id !== currentUser?.id));
//     } catch (error) {
//       console.log(error);
//     }
//   };

//   // FETCH MESSAGES
//   const fetchMessages = async (userId: string) => {
//     try {
//       const res = await api.get(`/messages/${userId}`, {
//         headers: { Authorization: token },
//       });
//       setMessages(res.data.messages);
//     } catch (error) {
//       console.log(error);
//     }
//   };

//   useEffect(() => {
//     if (token && currentUser) fetchUsers();
//   }, [token, currentUser]);

//   useEffect(() => {
//     socket.on("new-user", () => fetchUsers());
//     return () => { socket.off("new-user"); };
//   }, []);

//   useEffect(() => {
//     socket.on("online-users", (users) => setOnlineUsers(users));
//     return () => { socket.off("online-users"); };
//   }, []);

//   // ✅ receive-message — SIRF messages update karo, notification NAHI
//   // Notification socket "new-message" se ho rahi hai upar
//   useEffect(() => {
//     socket.on("receive-message", (newMessage) => {
//       const currentUserId = currentUser?.id;
//       if (newMessage.sender?._id === currentUserId) return;

//       if (selectedUser?._id === newMessage.sender._id) {
//         setMessages((prev) => [...prev, newMessage]);
//       }
//     });

//     return () => { socket.off("receive-message"); };
//   }, [selectedUser, currentUser]);

//   useEffect(() => {
//     messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
//   }, [messages]);

//   const handleSelectUser = (user: User) => {
//     setSelectedUser(user);
//     fetchMessages(user._id);
//   };

//   const handleSendMessage = async () => {
//     if (!message || !selectedUser || !currentUser) return;

//     const tempMessage = {
//       _id: Date.now().toString(),
//       sender: { _id: currentUser.id },
//       receiver: selectedUser,
//       text: message,
//       seen: false,
//       createdAt: new Date().toISOString(),
//     };

//     setMessages((prev) => [...prev, tempMessage]);

//     // ✅ REST API se — backend FCM + socket dono handle karega
//     await api.post(
//       "/messages",
//       { receiverId: selectedUser._id, text: message },
//       { headers: { Authorization: token } }
//     );

//     setMessage("");
//   };

//   return (
//     <div className="h-screen flex overflow-hidden">
//       <div className="w-[120px] sm:w-[250px] md:w-[320px] border-r bg-white overflow-y-auto">
//         <h1 className="text-lg sm:text-2xl md:text-4xl font-bold p-4">Chats</h1>
//         <div className="flex flex-col gap-3 p-2">
//           {users.map((user) => (
//             <div
//               key={user._id}
//               onClick={() => handleSelectUser(user)}
//               className="border rounded-2xl p-3 cursor-pointer hover:bg-gray-100 transition-all"
//             >
//               <h2 className="text-sm sm:text-lg md:text-xl font-semibold leading-tight">
//                 {user.name}
//               </h2>
//               <p className="text-[10px] sm:text-xs md:text-sm text-gray-500 break-all">
//                 {user.email}
//               </p>
//               <div className="flex items-center gap-2 mt-1">
//                 <div
//                   className={`w-2.5 h-2.5 rounded-full ${
//                     onlineUsers.includes(String(user._id))
//                       ? "bg-green-500"
//                       : "bg-gray-400"
//                   }`}
//                 />
//                 <span
//                   className={`text-[10px] sm:text-xs font-medium ${
//                     onlineUsers.includes(String(user._id))
//                       ? "text-green-600"
//                       : "text-gray-500"
//                   }`}
//                 >
//                   {onlineUsers.includes(String(user._id)) ? "Online" : "Offline"}
//                 </span>
//               </div>
//             </div>
//           ))}
//         </div>
//       </div>

//       <div className="flex-1 flex flex-col bg-[#efeae2]">
//         {selectedUser ? (
//           <>
//             <div className="bg-white p-3 md:p-4 border-b">
//               <h2 className="text-lg md:text-2xl font-semibold">
//                 {selectedUser.name}
//               </h2>
//               <p
//                 className={`text-xs md:text-sm font-medium ${
//                   onlineUsers.includes(String(selectedUser._id))
//                     ? "text-green-500"
//                     : "text-gray-500"
//                 }`}
//               >
//                 {onlineUsers.includes(String(selectedUser._id))
//                   ? "Online"
//                   : "Offline"}
//               </p>
//             </div>

//             <div className="flex-1 overflow-y-auto p-3 md:p-6 flex flex-col gap-3">
//               {messages.map((msg) => {
//                 const isOwnMessage = msg.sender?._id === currentUser?.id;
//                 return (
//                   <div
//                     key={msg._id}
//                     className={`flex ${isOwnMessage ? "justify-end" : "justify-start"}`}
//                   >
//                     <div
//                       className={`max-w-[220px] sm:max-w-[280px] md:max-w-[320px] px-4 py-3 rounded-2xl shadow-md ${
//                         isOwnMessage ? "bg-[#d9fdd3]" : "bg-white"
//                       }`}
//                     >
//                       <p className="text-sm md:text-base break-words">{msg.text}</p>
//                       <div className="flex items-center justify-end gap-1 mt-2">
//                         <span className="text-[10px] md:text-xs text-black/60">
//                           {new Date(msg.createdAt).toLocaleTimeString([], {
//                             hour: "2-digit",
//                             minute: "2-digit",
//                           })}
//                         </span>
//                       </div>
//                     </div>
//                   </div>
//                 );
//               })}
//               <div ref={messagesEndRef} />
//             </div>

//             <div className="p-3 md:p-4 bg-white border-t flex gap-2">
//               <input
//                 type="text"
//                 value={message}
//                 placeholder="Type message..."
//                 onChange={(e) => setMessage(e.target.value)}
//                 onKeyDown={(e) => {
//                   if (e.key === "Enter") handleSendMessage();
//                 }}
//                 className="flex-1 border rounded-2xl px-4 py-3 outline-none text-sm md:text-lg"
//               />
//               {message.trim() && (
//                 <button
//                   onClick={handleSendMessage}
//                   className="bg-green-500 hover:bg-green-600 text-white px-4 md:px-8 rounded-2xl text-sm md:text-lg font-semibold transition-all"
//                 >
//                   Send
//                 </button>
//               )}
//             </div>
//           </>
//         ) : (
//           <div className="flex items-center justify-center h-full text-lg md:text-4xl text-gray-400 text-center px-4">
//             Select user to start chatting
//           </div>
//         )}
//       </div>
//     </div>
//   );
// }




"use client";

import { useEffect, useRef, useState } from "react";
import { useRouter } from "next/navigation";
import api from "@/lib/axios";
import { useServiceWorker } from "@/lib/userServiceWorker";
import socket, { connectSocket } from "@/lib/socket";

interface User {
  _id: string;
  name: string;
  email: string;
}

interface Message {
  _id: string;
  sender: any;
  receiver: any;
  text: string;
  seen: boolean;
  createdAt: string;
}

export default function ChatPage() {
  const router = useRouter();
  const messagesEndRef = useRef<HTMLDivElement>(null);
  const [users, setUsers] = useState<User[]>([]);
  const [messages, setMessages] = useState<Message[]>([]);
  const [selectedUser, setSelectedUser] = useState<User | null>(null);
  const [message, setMessage] = useState("");
  const [onlineUsers, setOnlineUsers] = useState<string[]>([]);
  const [currentUser, setCurrentUser] = useState<any>(null);
  const [loggingOut, setLoggingOut] = useState(false);

  const token =
    typeof window !== "undefined" ? localStorage.getItem("token") : null;

  const { notifyServiceWorker } = useServiceWorker();

  // CURRENT USER
  useEffect(() => {
    const user = localStorage.getItem("user");
    if (!user) {
      router.push("/login");
      return;
    }
    setCurrentUser(JSON.parse(user));
  }, []);

  // SOCKET CONNECT + new-message listener
  useEffect(() => {
    const user = JSON.parse(localStorage.getItem("user") || "{}");
    if (!user?.id) return;

    connectSocket(user.id);

    socket.on("new-message", ({ message, senderId, senderName }) => {
      if (senderId === user.id) return;
      setMessages((prev) => [...prev, message]);
      if (!document.hasFocus()) {
        notifyServiceWorker({ senderName, text: message.text, senderId });
      }
    });

    return () => { socket.off("new-message"); };
  }, []);

  // FCM TOKEN save
  useEffect(() => {
    if (!currentUser || !token) return;
    const saveFCMToken = async () => {
      try {
        const { getFCMToken } = await import("@/lib/getFCMToken");
        const fcmToken = await getFCMToken();
        if (!fcmToken) return;
        await api.post("/auth/fcm-token", { fcmToken }, { headers: { Authorization: token } });
        console.log("[FCM] Token saved");
      } catch (err) {
        console.error("[FCM] Save error:", err);
      }
    };
    saveFCMToken();
  }, [currentUser]);

  // SOCKET JOIN
  useEffect(() => {
    if (currentUser?.id) socket.emit("join", currentUser.id);
  }, [currentUser]);

  // FETCH USERS
  const fetchUsers = async () => {
    try {
      const res = await api.get("/auth", { headers: { Authorization: token } });
      setUsers(res.data.users.filter((u: User) => u._id !== currentUser?.id));
    } catch (error) { console.log(error); }
  };

  // FETCH MESSAGES
  const fetchMessages = async (userId: string) => {
    try {
      const res = await api.get(`/messages/${userId}`, { headers: { Authorization: token } });
      setMessages(res.data.messages);
    } catch (error) { console.log(error); }
  };

  useEffect(() => {
    if (token && currentUser) fetchUsers();
  }, [token, currentUser]);

  useEffect(() => {
    socket.on("new-user", () => fetchUsers());
    return () => { socket.off("new-user"); };
  }, []);

  useEffect(() => {
    socket.on("online-users", (users) => setOnlineUsers(users));
    return () => { socket.off("online-users"); };
  }, []);

  useEffect(() => {
    socket.on("receive-message", (newMessage) => {
      if (newMessage.sender?._id === currentUser?.id) return;
      if (selectedUser?._id === newMessage.sender._id) {
        setMessages((prev) => [...prev, newMessage]);
      }
    });
    return () => { socket.off("receive-message"); };
  }, [selectedUser, currentUser]);

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages]);

  // ✅ LOGOUT
  const handleLogout = async () => {
    setLoggingOut(true);
    try {
      await api.post("/auth/logout", {}, { headers: { Authorization: token } });
    } catch (err) {
      console.error("Logout error:", err);
    } finally {
      socket.disconnect();
      localStorage.removeItem("token");
      localStorage.removeItem("user");
      router.push("/login");
    }
  };

  const handleSelectUser = (user: User) => {
    setSelectedUser(user);
    fetchMessages(user._id);
  };

  const handleSendMessage = async () => {
    if (!message || !selectedUser || !currentUser) return;
    const tempMessage = {
      _id: Date.now().toString(),
      sender: { _id: currentUser.id },
      receiver: selectedUser,
      text: message,
      seen: false,
      createdAt: new Date().toISOString(),
    };
    setMessages((prev) => [...prev, tempMessage]);
    await api.post(
      "/messages",
      { receiverId: selectedUser._id, text: message },
      { headers: { Authorization: token } }
    );
    setMessage("");
  };

  // Avatar initials
  const getInitials = (name: string) =>
    name?.split(" ").map((n) => n[0]).join("").toUpperCase().slice(0, 2) ?? "?";

  return (
    <div className="h-screen flex overflow-hidden">
      {/* SIDEBAR */}
      <div className="w-[200px] sm:w-[260px] md:w-[320px] border-r bg-white flex flex-col">

        {/* ✅ CURRENT USER INFO + LOGOUT */}
        <div className="flex items-center justify-between px-4 py-3 border-b bg-gray-50">
          <div className="flex items-center gap-2 min-w-0">
            {/* Avatar */}
            <div className="w-9 h-9 rounded-full bg-green-500 flex items-center justify-center text-white text-sm font-bold flex-shrink-0">
              {getInitials(currentUser?.name ?? "")}
            </div>
            {/* Name + Email */}
            <div className="min-w-0">
              <p className="text-sm font-semibold text-gray-800 truncate leading-tight">
                {currentUser?.name}
              </p>
              <p className="text-[11px] text-gray-400 truncate leading-tight">
                {currentUser?.email}
              </p>
            </div>
          </div>

          {/* Logout Button */}
          <button
            onClick={handleLogout}
            disabled={loggingOut}
            title="Logout"
            className="flex-shrink-0 ml-2 flex items-center gap-1 text-xs text-red-500 hover:text-red-700 hover:bg-red-50 px-2 py-1.5 rounded-lg transition-all disabled:opacity-50"
          >
            {/* Logout icon */}
            <svg xmlns="http://www.w3.org/2000/svg" className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
              <path strokeLinecap="round" strokeLinejoin="round" d="M17 16l4-4m0 0l-4-4m4 4H7m6 4v1a2 2 0 01-2 2H5a2 2 0 01-2-2V7a2 2 0 012-2h6a2 2 0 012 2v1" />
            </svg>
            <span className="hidden sm:inline">{loggingOut ? "..." : "Logout"}</span>
          </button>
        </div>

        {/* Chats heading */}
        <div className="px-4 pt-3 pb-1">
          <h1 className="text-xl md:text-2xl font-bold text-gray-800">Chats</h1>
        </div>

        {/* Users list */}
        <div className="flex-1 overflow-y-auto flex flex-col gap-2 p-2">
          {users.map((user) => (
            <div
              key={user._id}
              onClick={() => handleSelectUser(user)}
              className={`border rounded-2xl p-3 cursor-pointer hover:bg-gray-100 transition-all ${
                selectedUser?._id === user._id ? "bg-green-50 border-green-300" : ""
              }`}
            >
              <h2 className="text-sm sm:text-base font-semibold leading-tight truncate">
                {user.name}
              </h2>
              <p className="text-[10px] sm:text-xs text-gray-500 truncate">
                {user.email}
              </p>
              <div className="flex items-center gap-1.5 mt-1">
                <div
                  className={`w-2 h-2 rounded-full ${
                    onlineUsers.includes(String(user._id)) ? "bg-green-500" : "bg-gray-300"
                  }`}
                />
                <span
                  className={`text-[10px] font-medium ${
                    onlineUsers.includes(String(user._id)) ? "text-green-600" : "text-gray-400"
                  }`}
                >
                  {onlineUsers.includes(String(user._id)) ? "Online" : "Offline"}
                </span>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* CHAT AREA */}
      <div className="flex-1 flex flex-col bg-[#efeae2]">
        {selectedUser ? (
          <>
            <div className="bg-white p-3 md:p-4 border-b flex items-center gap-3">
              <div className="w-9 h-9 rounded-full bg-blue-400 flex items-center justify-center text-white text-sm font-bold flex-shrink-0">
                {getInitials(selectedUser.name)}
              </div>
              <div>
                <h2 className="text-base md:text-xl font-semibold leading-tight">
                  {selectedUser.name}
                </h2>
                <p className={`text-xs font-medium ${
                  onlineUsers.includes(String(selectedUser._id)) ? "text-green-500" : "text-gray-400"
                }`}>
                  {onlineUsers.includes(String(selectedUser._id)) ? "Online" : "Offline"}
                </p>
              </div>
            </div>

            <div className="flex-1 overflow-y-auto p-3 md:p-6 flex flex-col gap-3">
              {messages.map((msg) => {
                const isOwnMessage = msg.sender?._id === currentUser?.id;
                return (
                  <div key={msg._id} className={`flex ${isOwnMessage ? "justify-end" : "justify-start"}`}>
                    <div className={`max-w-[220px] sm:max-w-[280px] md:max-w-[360px] px-4 py-2.5 rounded-2xl shadow-sm ${
                      isOwnMessage ? "bg-[#d9fdd3]" : "bg-white"
                    }`}>
                      <p className="text-sm md:text-base break-words">{msg.text}</p>
                      <div className="flex justify-end mt-1">
                        <span className="text-[10px] text-black/40">
                          {new Date(msg.createdAt).toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" })}
                        </span>
                      </div>
                    </div>
                  </div>
                );
              })}
              <div ref={messagesEndRef} />
            </div>

            <div className="p-3 md:p-4 bg-white border-t flex gap-2">
              <input
                type="text"
                value={message}
                placeholder="Type message..."
                onChange={(e) => setMessage(e.target.value)}
                onKeyDown={(e) => { if (e.key === "Enter") handleSendMessage(); }}
                className="flex-1 border rounded-2xl px-4 py-3 outline-none text-sm md:text-base"
              />
              {message.trim() && (
                <button
                  onClick={handleSendMessage}
                  className="bg-green-500 hover:bg-green-600 text-white px-5 md:px-8 rounded-2xl text-sm md:text-base font-semibold transition-all"
                >
                  Send
                </button>
              )}
            </div>
          </>
        ) : (
          <div className="flex items-center justify-center h-full text-lg md:text-3xl text-gray-400 text-center px-4">
            Select a user to start chatting
          </div>
        )}
      </div>
    </div>
  );
}
