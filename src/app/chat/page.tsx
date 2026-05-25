// "use client";

// import {

//   useEffect,

//   useRef,

//   useState

// } from "react";

// import {

//   useRouter

// } from "next/navigation";

// import api from "@/lib/axios";

// import socket from "@/lib/socket";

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

//   const router =
//     useRouter();

//   const messagesEndRef =
//     useRef<HTMLDivElement>(null);

//   const [users,
//     setUsers] =
//       useState<User[]>([]);

//   const [messages,
//     setMessages] =
//       useState<Message[]>([]);

//   const [selectedUser,
//     setSelectedUser] =
//       useState<User | null>(null);

//   const [message,
//     setMessage] =
//       useState("");

//   const [onlineUsers,
//     setOnlineUsers] =
//       useState<string[]>([]);

//   const [currentUser,
//     setCurrentUser] =
//       useState<any>(null);

//   const token =
//     typeof window !==
//       "undefined"

//       ? localStorage.getItem(
//           "token"
//         )

//       : null;

//   // CURRENT USER
//   useEffect(() => {

//     const user =
//       localStorage.getItem(
//         "user"
//       );

//     if (!user) {

//       router.push(
//         "/login"
//       );

//       return;
//     }

//     const parsedUser =
//       JSON.parse(user);

//     console.log(
//       "CURRENT USER:",
//       parsedUser
//     );

//     setCurrentUser(
//       parsedUser
//     );

//   }, []);

//   // SOCKET JOIN
//   useEffect(() => {

//     if (currentUser?.id) {

//       socket.emit(

//         "join",

//         currentUser.id
//       );

//       console.log(
//         "JOIN:",
//         currentUser.id
//       );
//     }

//   }, [currentUser]);

//   // FETCH USERS
//   const fetchUsers =
//     async () => {

//       try {

//         const res =
//           await api.get(

//             "/auth",

//             {

//               headers: {

//                 Authorization:
//                   token
//               }
//             }
//           );

//         setUsers(

//           res.data.users.filter(
//             (u: User) =>

//               u._id !==
//               currentUser?.id
//           )
//         );

//       } catch (error) {

//         console.log(error);
//       }
//     };

//   // FETCH MESSAGES
//   const fetchMessages =
//     async (
//       userId: string
//     ) => {

//       try {

//         const res =
//           await api.get(

//             `/messages/${userId}`,

//             {

//               headers: {

//                 Authorization:
//                   token
//               }
//             }
//           );

//         setMessages(
//           res.data.messages
//         );

//       } catch (error) {

//         console.log(error);
//       }
//     };

//   // INITIAL USERS
//   useEffect(() => {

//     if (
//       token &&
//       currentUser
//     ) {

//       fetchUsers();
//     }

//   }, [

//     token,

//     currentUser
//   ]);

//   // REALTIME NEW USER
//   useEffect(() => {

//     socket.on(

//       "new-user",

//       () => {

//         fetchUsers();
//       }
//     );

//     return () => {

//       socket.off(
//         "new-user"
//       );
//     };

//   }, []);

//   // ONLINE USERS
//   useEffect(() => {

//     socket.on(

//       "online-users",

//       (users) => {

//         console.log(
//           "ONLINE:",
//           users
//         );

//         setOnlineUsers(
//           users
//         );
//       }
//     );

//     return () => {

//       socket.off(
//         "online-users"
//       );
//     };

//   }, []);

//   // RECEIVE MESSAGE
//   useEffect(() => {

//     socket.on(

//       "receive-message",

//       (newMessage) => {

//         console.log(
//           "NEW MESSAGE:",
//           newMessage
//         );

//         // SAME CHAT OPEN
//         if (

//           selectedUser?._id ===

//           newMessage.sender._id

//         ) {

//           setMessages(
//             (prev) => [

//               ...prev,

//               newMessage
//             ]
//           );
//         }

//         // BROWSER NOTIFICATION
//         if (

//           Notification.permission ===
//             "granted"

//         ) {

//           new Notification(

//             newMessage.sender.name,

//             {

//               body:
//                 newMessage.text,

//               icon:
//                 "/chat.png"
//             }
//           );
//         }
//       }
//     );

//     return () => {

//       socket.off(
//         "receive-message"
//       );
//     };

//   }, [selectedUser]);

//   // NOTIFICATION PERMISSION
//   useEffect(() => {

//     if (

//       Notification.permission !==
//       "granted"

//     ) {

//       Notification.requestPermission();
//     }

//   }, []);

//   // AUTO SCROLL
//   useEffect(() => {

//     messagesEndRef.current
//       ?.scrollIntoView({

//         behavior:
//           "smooth"
//       });

//   }, [messages]);

//   // SELECT USER
//   const handleSelectUser =
//     (user: User) => {

//       setSelectedUser(
//         user
//       );

//       fetchMessages(
//         user._id
//       );
//     };

//   // SEND MESSAGE
//   const handleSendMessage =
//     async () => {

//       if (

//         !message ||

//         !selectedUser ||

//         !currentUser
//       ) {

//         return;
//       }

//       // IMPORTANT
//       const messageData = {

//         sender:
//           currentUser.id,

//         receiver:
//           selectedUser._id,

//         text: message
//       };

//       console.log(
//         "SENDING:",
//         messageData
//       );

//       // LOCAL UI
//       const tempMessage = {

//         _id:
//           Date.now().toString(),

//         sender: {

//           _id:
//             currentUser.id
//         },

//         receiver:
//           selectedUser,

//         text: message,

//         seen: false,

//         createdAt:
//           new Date().toISOString()
//       };

//       setMessages(
//         (prev) => [

//           ...prev,

//           tempMessage
//         ]
//       );

//       // SOCKET SEND
//       socket.emit(

//         "send-message",

//         messageData
//       );

//       setMessage("");
//     };

//   return (

//     <div className="h-screen flex overflow-hidden">

//       {/* SIDEBAR */}
//       <div
//         className="

//           w-[120px]
//           sm:w-[250px]
//           md:w-[320px]

//           border-r
//           bg-white
//           overflow-y-auto
//         "
//       >

//         <h1
//           className="

//             text-lg
//             sm:text-2xl
//             md:text-4xl

//             font-bold
//             p-4
//           "
//         >

//           Chats

//         </h1>

//         <div className="flex flex-col gap-3 p-2">

//           {users.map(
//             (user) => (

//               <div

//                 key={user._id}

//                 onClick={() =>
//                   handleSelectUser(
//                     user
//                   )
//                 }

//                 className="

//                   border
//                   rounded-2xl
//                   p-3

//                   cursor-pointer

//                   hover:bg-gray-100

//                   transition-all
//                 "
//               >

//                 <div>

//                   <h2
//                     className="

//                       text-sm
//                       sm:text-lg
//                       md:text-xl

//                       font-semibold
//                       leading-tight
//                     "
//                   >

//                     {user.name}

//                   </h2>

//                   <p
//                     className="

//                       text-[10px]
//                       sm:text-xs
//                       md:text-sm

//                       text-gray-500

//                       break-all
//                     "
//                   >

//                     {user.email}

//                   </p>

//                   {/* ONLINE OFFLINE */}
//                   <div
//                     className="

//                       flex
//                       items-center
//                       gap-2
//                       mt-1
//                     "
//                   >

//                     <div
//                       className={`

//                         w-2.5
//                         h-2.5
//                         rounded-full

//                         ${
//                           onlineUsers.includes(
//                             String(user._id)
//                           )

//                             ? "bg-green-500"

//                             : "bg-gray-400"
//                         }
//                       `}
//                     />

//                     <span
//                       className={`

//                         text-[10px]
//                         sm:text-xs

//                         font-medium

//                         ${
//                           onlineUsers.includes(
//                             String(user._id)
//                           )

//                             ? "text-green-600"

//                             : "text-gray-500"
//                         }
//                       `}
//                     >

//                       {
//                         onlineUsers.includes(
//                           String(user._id)
//                         )

//                           ? "Online"

//                           : "Offline"
//                       }

//                     </span>

//                   </div>

//                 </div>

//               </div>
//             )
//           )}

//         </div>

//       </div>

//       {/* CHAT AREA */}
//       <div
//         className="

//           flex-1
//           flex
//           flex-col

//           bg-[#efeae2]
//         "
//       >

//         {selectedUser ? (

//           <>

//             {/* HEADER */}
//             <div
//               className="

//                 bg-white
//                 p-3
//                 md:p-4

//                 border-b
//               "
//             >

//               <h2
//                 className="

//                   text-lg
//                   md:text-2xl

//                   font-semibold
//                 "
//               >

//                 {selectedUser.name}

//               </h2>

//               <p
//                 className={`

//                   text-xs
//                   md:text-sm

//                   font-medium

//                   ${
//                     onlineUsers.includes(
//                       String(
//                         selectedUser._id
//                       )
//                     )

//                       ? "text-green-500"

//                       : "text-gray-500"
//                   }
//                 `}
//               >

//                 {
//                   onlineUsers.includes(
//                     String(
//                       selectedUser._id
//                     )
//                   )

//                     ? "Online"

//                     : "Offline"
//                 }

//               </p>

//             </div>

//             {/* MESSAGES */}
//             <div
//               className="

//                 flex-1
//                 overflow-y-auto

//                 p-3
//                 md:p-6

//                 flex
//                 flex-col
//                 gap-3
//               "
//             >

//               {messages.map(
//                 (msg) => {

//                   const isOwnMessage =

//                     msg.sender?._id ===

//                     currentUser?.id;

//                   return (

//                     <div

//                       key={msg._id}

//                       className={`

//                         flex

//                         ${
//                           isOwnMessage

//                             ? "justify-end"

//                             : "justify-start"
//                         }
//                       `}
//                     >

//                       <div

//                         className={`

//                           max-w-[220px]
//                           sm:max-w-[280px]
//                           md:max-w-[320px]

//                           px-4
//                           py-3

//                           rounded-2xl
//                           shadow-md

//                           ${
//                             isOwnMessage

//                               ? "bg-[#d9fdd3]"

//                               : "bg-white"
//                           }
//                         `}
//                       >

//                         <p
//                           className="

//                             text-sm
//                             md:text-base

//                             break-words
//                           "
//                         >

//                           {msg.text}

//                         </p>

//                         <div
//                           className="

//                             flex
//                             items-center
//                             justify-end
//                             gap-1
//                             mt-2
//                           "
//                         >

//                             <span
//                               className="

//                                 text-[10px]
//                                 md:text-xs

//                                 text-black/60
//                               "
//                             >

//                               {new Date(
//                                 msg.createdAt
//                               ).toLocaleTimeString(
//                                 [],

//                                 {

//                                   hour:
//                                     "2-digit",

//                                   minute:
//                                     "2-digit"
//                                 }
//                               )}

//                             </span>

//                         </div>

//                       </div>

//                     </div>
//                   );
//                 }
//               )}

//               <div
//                 ref={
//                   messagesEndRef
//                 }
//               />

//             </div>

//             {/* INPUT */}
//             <div
//               className="

//                 p-3
//                 md:p-4

//                 bg-white
//                 border-t

//                 flex
//                 gap-2
//               "
//             >

//               <input

//                 type="text"

//                 value={message}

//                 placeholder="Type message..."

//                 onChange={(e) =>
//                   setMessage(
//                     e.target.value
//                   )
//                 }

//                 onKeyDown={(e) => {

//                   if (
//                     e.key ===
//                     "Enter"
//                   ) {

//                     handleSendMessage();
//                   }
//                 }}

//                 className="

//                   flex-1

//                   border
//                   rounded-2xl

//                   px-4
//                   py-3

//                   outline-none

//                   text-sm
//                   md:text-lg
//                 "
//               />

//               {
//                 message.trim() && (

//                   <button

//                     onClick={
//                       handleSendMessage
//                     }

//                     className="

//                       bg-green-500
//                       hover:bg-green-600

//                       text-white

//                       px-4
//                       md:px-8

//                       rounded-2xl

//                       text-sm
//                       md:text-lg

//                       font-semibold

//                       transition-all
//                     "
//                   >

//                     Send

//                   </button>
//                 )
//               }

//             </div>

//           </>

//         ) : (

//           <div
//             className="

//               flex
//               items-center
//               justify-center

//               h-full

//               text-lg
//               md:text-4xl

//               text-gray-400

//               text-center

//               px-4
//             "
//           >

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
// import socket from "@/lib/socket";
// import { useServiceWorker } from "@/lib/userService"; // ✅ IMPORT ADD
import { useServiceWorker } from "@/lib/userServiceWorker"; // ✅ cleaner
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

  const token =
    typeof window !== "undefined" ? localStorage.getItem("token") : null;

  // ✅ SW hook — permission + registration handle karega
  const { notifyServiceWorker } = useServiceWorker();

  // CURRENT USER
  useEffect(() => {
    const user = localStorage.getItem("user");
    if (!user) {
      router.push("/login");
      return;
    }
    const parsedUser = JSON.parse(user);
    setCurrentUser(parsedUser);
  }, []);












// Chat component mein ye add karo

useEffect(() => {
  const user = JSON.parse(localStorage.getItem("user") || "{}");
  if (user?.id) {
    connectSocket(user.id); // ✅ Room join
  }

  // ✅ Sirf receiver ko message milega (self nahi)
  socket.on("new-message", ({ message, senderId, senderName }) => {
    const currentUserId = JSON.parse(localStorage.getItem("user") || "{}").id;
    
    // Double safety: agar sender aur current user same hain toh ignore
    if (senderId === currentUserId) return;

    setMessages(prev => [...prev, message]);

    // Notification (agar tab focus nahi hai)
    if (!document.hasFocus()) {
      notifyServiceWorker({ senderName, text: message.text, senderId });
    }
  });

  return () => {
    socket.off("new-message");
  };
}, []);














  // ✅ FCM TOKEN — currentUser milne ke baad token generate + backend pe save
  useEffect(() => {
    if (!currentUser || !token) return;

    const saveFCMToken = async () => {
      try {
        const { getFCMToken } = await import("@/lib/getFCMToken");
        const fcmToken = await getFCMToken();
        if (!fcmToken) return;

        await api.post(
          "/auth/fcm-token",
          { fcmToken },
          { headers: { Authorization: token } }
        );
        console.log("[FCM] Token saved to backend");
      } catch (err) {
        console.error("[FCM] Save error:", err);
      }
    };

    saveFCMToken();
  }, [currentUser]);

  // ✅ FOREGROUND MESSAGE HANDLER — tab open ho tab bhi notification
  useEffect(() => {
    if (!currentUser) return;

    let unsubscribe: (() => void) | undefined;

    const setupForeground = async () => {
      const { getMessagingInstance, onMessage } = await import("@/lib/firebase");
      const messaging = getMessagingInstance();
      if (!messaging) return;

      unsubscribe = onMessage(messaging, (payload) => {
        console.log("[FCM] Foreground message:", payload);
        const senderId = payload.data?.senderId;

        // Sirf tab alag chat open ho ya koi chat select na ho tab notification
        if (senderId && selectedUser?._id !== senderId) {
          notifyServiceWorker({
            senderName: payload.notification?.title ?? "New Message",
            text: payload.notification?.body ?? "",
            senderId,
          });
        }
      });
    };

    setupForeground();
    return () => unsubscribe?.();
  }, [currentUser, selectedUser]);

  // SOCKET JOIN
  useEffect(() => {
    if (currentUser?.id) {
      socket.emit("join", currentUser.id);
    }
  }, [currentUser]);

  // FETCH USERS
  const fetchUsers = async () => {
    try {
      const res = await api.get("/auth", {
        headers: { Authorization: token },
      });
      setUsers(
        res.data.users.filter((u: User) => u._id !== currentUser?.id)
      );
    } catch (error) {
      console.log(error);
    }
  };

  // FETCH MESSAGES
  const fetchMessages = async (userId: string) => {
    try {
      const res = await api.get(`/messages/${userId}`, {
        headers: { Authorization: token },
      });
      setMessages(res.data.messages);
    } catch (error) {
      console.log(error);
    }
  };

  // INITIAL USERS
  useEffect(() => {
    if (token && currentUser) fetchUsers();
  }, [token, currentUser]);

  // REALTIME NEW USER
  useEffect(() => {
    socket.on("new-user", () => fetchUsers());
    return () => { socket.off("new-user"); };
  }, []);

  // ONLINE USERS
  useEffect(() => {
    socket.on("online-users", (users) => setOnlineUsers(users));
    return () => { socket.off("online-users"); };
  }, []);

  // RECEIVE MESSAGE — socket se (tab open ho tab)
  useEffect(() => {
    socket.on("receive-message", (newMessage) => {
      console.log("NEW MESSAGE:", newMessage);

      // Same chat open hai toh messages mein add karo
      if (selectedUser?._id === newMessage.sender._id) {
        setMessages((prev) => [...prev, newMessage]);
      }

      // ✅ Tab open ho lekin alag chat open ho — SW se notification
      if (selectedUser?._id !== newMessage.sender._id) {
        notifyServiceWorker({
          senderName: newMessage.sender.name,
          text: newMessage.text,
          senderId: newMessage.sender._id,
        });
      }
    });

    return () => { socket.off("receive-message"); };
  }, [selectedUser, notifyServiceWorker]);

  // NOTIFICATION PERMISSION
  useEffect(() => {
    if (Notification.permission !== "granted") {
      Notification.requestPermission();
    }
  }, []);

  // AUTO SCROLL
  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages]);

  // SELECT USER
  const handleSelectUser = (user: User) => {
    setSelectedUser(user);
    fetchMessages(user._id);
  };

  // SEND MESSAGE
  const handleSendMessage = async () => {
    if (!message || !selectedUser || !currentUser) return;

    const messageData = {
      sender: currentUser.id,
      receiver: selectedUser._id,
      text: message,
    };

    const tempMessage = {
      _id: Date.now().toString(),
      sender: { _id: currentUser.id },
      receiver: selectedUser,
      text: message,
      seen: false,
      createdAt: new Date().toISOString(),
    };

    setMessages((prev) => [...prev, tempMessage]);
    socket.emit("send-message", messageData);
    setMessage("");
  };

  return (
    <div className="h-screen flex overflow-hidden">
      {/* SIDEBAR */}
      <div className="w-[120px] sm:w-[250px] md:w-[320px] border-r bg-white overflow-y-auto">
        <h1 className="text-lg sm:text-2xl md:text-4xl font-bold p-4">Chats</h1>
        <div className="flex flex-col gap-3 p-2">
          {users.map((user) => (
            <div
              key={user._id}
              onClick={() => handleSelectUser(user)}
              className="border rounded-2xl p-3 cursor-pointer hover:bg-gray-100 transition-all"
            >
              <h2 className="text-sm sm:text-lg md:text-xl font-semibold leading-tight">
                {user.name}
              </h2>
              <p className="text-[10px] sm:text-xs md:text-sm text-gray-500 break-all">
                {user.email}
              </p>
              <div className="flex items-center gap-2 mt-1">
                <div
                  className={`w-2.5 h-2.5 rounded-full ${
                    onlineUsers.includes(String(user._id))
                      ? "bg-green-500"
                      : "bg-gray-400"
                  }`}
                />
                <span
                  className={`text-[10px] sm:text-xs font-medium ${
                    onlineUsers.includes(String(user._id))
                      ? "text-green-600"
                      : "text-gray-500"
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
            {/* HEADER */}
            <div className="bg-white p-3 md:p-4 border-b">
              <h2 className="text-lg md:text-2xl font-semibold">
                {selectedUser.name}
              </h2>
              <p
                className={`text-xs md:text-sm font-medium ${
                  onlineUsers.includes(String(selectedUser._id))
                    ? "text-green-500"
                    : "text-gray-500"
                }`}
              >
                {onlineUsers.includes(String(selectedUser._id))
                  ? "Online"
                  : "Offline"}
              </p>
            </div>

            {/* MESSAGES */}
            <div className="flex-1 overflow-y-auto p-3 md:p-6 flex flex-col gap-3">
              {messages.map((msg) => {
                const isOwnMessage = msg.sender?._id === currentUser?.id;
                return (
                  <div
                    key={msg._id}
                    className={`flex ${isOwnMessage ? "justify-end" : "justify-start"}`}
                  >
                    <div
                      className={`max-w-[220px] sm:max-w-[280px] md:max-w-[320px] px-4 py-3 rounded-2xl shadow-md ${
                        isOwnMessage ? "bg-[#d9fdd3]" : "bg-white"
                      }`}
                    >
                      <p className="text-sm md:text-base break-words">{msg.text}</p>
                      <div className="flex items-center justify-end gap-1 mt-2">
                        <span className="text-[10px] md:text-xs text-black/60">
                          {new Date(msg.createdAt).toLocaleTimeString([], {
                            hour: "2-digit",
                            minute: "2-digit",
                          })}
                        </span>
                      </div>
                    </div>
                  </div>
                );
              })}
              <div ref={messagesEndRef} />
            </div>

            {/* INPUT */}
            <div className="p-3 md:p-4 bg-white border-t flex gap-2">
              <input
                type="text"
                value={message}
                placeholder="Type message..."
                onChange={(e) => setMessage(e.target.value)}
                onKeyDown={(e) => {
                  if (e.key === "Enter") handleSendMessage();
                }}
                className="flex-1 border rounded-2xl px-4 py-3 outline-none text-sm md:text-lg"
              />
              {message.trim() && (
                <button
                  onClick={handleSendMessage}
                  className="bg-green-500 hover:bg-green-600 text-white px-4 md:px-8 rounded-2xl text-sm md:text-lg font-semibold transition-all"
                >
                  Send
                </button>
              )}
            </div>
          </>
        ) : (
          <div className="flex items-center justify-center h-full text-lg md:text-4xl text-gray-400 text-center px-4">
            Select user to start chatting
          </div>
        )}
      </div>
    </div>
  );
}

