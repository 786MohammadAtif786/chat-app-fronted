// // self.addEventListener("push", (event) => {
// //   const data = event.data?.json() ?? {};
// //   self.registration.showNotification(data.title ?? "New Message", {
// //     body: data.body ?? "",
// //     icon: "/chat.png",
// //     tag: data.tag ?? "chat",
// //     renotify: true,
// //     data: { senderId: data.tag },
// //   });
// // });

// // self.addEventListener("notificationclick", (event) => {
// //   event.notification.close();
// //   event.waitUntil(
// //     clients.matchAll({ type: "window" }).then((clientList) => {
// //       for (const client of clientList) {
// //         if (client.url.includes("/chat") && "focus" in client) {
// //           return client.focus();
// //         }
// //       }
// //       if (clients.openWindow) return clients.openWindow("/chat");
// //     })
// //   );
// // });

// // // Background message event (socket se direct message aane pe)
// // self.addEventListener("message", (event) => {
// //   if (event.data?.type === "NEW_MESSAGE") {
// //     const { senderName, text, senderId } = event.data;
// //     self.registration.showNotification(senderName, {
// //       body: text,
// //       icon: "/chat.png",
// //       tag: senderId,
// //       renotify: true,
// //     });
// //   }
// // });



// //  apiKey: "AIzaSyBtXfoz2llJubP2rJl3fHIYlF9J53yboaI",
// //   authDomain: "push-notification-app-f2fed.firebaseapp.com",
// //   projectId: "push-notification-app-f2fed",
// //   storageBucket: "push-notification-app-f2fed.firebasestorage.app",
// //   messagingSenderId: "656080551475",
// //   appId: "1:656080551475:web:2143359bbaee870224ad46",
// //   measurementId: "G-G0FG8QJN0W"



// // Firebase scripts import karo SW mein
// importScripts("https://www.gstatic.com/firebasejs/10.12.0/firebase-app-compat.js");
// importScripts("https://www.gstatic.com/firebasejs/10.12.0/firebase-messaging-compat.js");

// firebase.initializeApp({
//    apiKey: "AIzaSyBtXfoz2llJubP2rJl3fHIYlF9J53yboaI",
//   authDomain: "push-notification-app-f2fed.firebaseapp.com",
//   projectId: "push-notification-app-f2fed",
//   storageBucket: "push-notification-app-f2fed.firebasestorage.app",
//   messagingSenderId: "656080551475",
//   appId: "1:656080551475:web:2143359bbaee870224ad46",
//   measurementId: "G-G0FG8QJN0W"
// });

// const messaging = firebase.messaging();

// // ✅ Background message handler (tab/browser band ho tab bhi kaam karega)
// messaging.onBackgroundMessage((payload) => {
//   console.log("Background message received:", payload);

//   const { title, body, tag } = payload.notification ?? {};

//   self.registration.showNotification(title ?? "New Message", {
//     body: body ?? "",
//     icon: "/chat.png",
//     tag: tag ?? "chat",
//     renotify: true,
//     data: { senderId: tag },
//   });
// });

// // Notification click handler
// self.addEventListener("notificationclick", (event) => {
//   event.notification.close();
//   event.waitUntil(
//     clients.matchAll({ type: "window" }).then((clientList) => {
//       for (const client of clientList) {
//         if (client.url.includes("/chat") && "focus" in client) {
//           return client.focus();
//         }
//       }
//       if (clients.openWindow) return clients.openWindow("/chat");
//     })
//   );
// });




// importScripts("https://www.gstatic.com/firebasejs/10.12.0/firebase-app-compat.js");
// importScripts("https://www.gstatic.com/firebasejs/10.12.0/firebase-messaging-compat.js");

// firebase.initializeApp({
//   apiKey: "AIzaSyBtXfoz2llJubP2rJl3fHIYlF9J53yboaI",
//   authDomain: "push-notification-app-f2fed.firebaseapp.com",
//   projectId: "push-notification-app-f2fed",
//   storageBucket: "push-notification-app-f2fed.firebasestorage.app",
//   messagingSenderId: "656080551475",
//   appId: "1:656080551475:web:2143359bbaee870224ad46",
// });

// const messaging = firebase.messaging();

// // ✅ Browser band ho tab FCM background message
// messaging.onBackgroundMessage((payload) => {
//   console.log("[SW] Background message:", payload);
//   const title = payload.notification?.title ?? "New Message";
//   const body = payload.notification?.body ?? "";
//   const senderId = payload.data?.senderId ?? "chat";

//   self.registration.showNotification(title, {
//     body,
//     icon: "/chat.png",
//     tag: senderId,
//     renotify: true,
//     data: { senderId },
//   });
// });

// // ✅ Tab open ho lekin SW se direct message aaye (userService.ts se)
// self.addEventListener("message", (event) => {
//   if (event.data?.type === "NEW_MESSAGE") {
//     const { senderName, text, senderId } = event.data;
//     self.registration.showNotification(senderName, {
//       body: text,
//       icon: "/chat.png",
//       tag: senderId,
//       renotify: true,
//     });
//   }
// });

// // Notification click
// self.addEventListener("notificationclick", (event) => {
//   event.notification.close();
//   event.waitUntil(
//     clients.matchAll({ type: "window", includeUncontrolled: true }).then((clientList) => {
//       for (const client of clientList) {
//         if (client.url.includes("/chat") && "focus" in client) {
//           return client.focus();
//         }
//       }
//       if (clients.openWindow) return clients.openWindow("/chat");
//     })
//   );
// });


importScripts("https://www.gstatic.com/firebasejs/10.12.0/firebase-app-compat.js");
importScripts("https://www.gstatic.com/firebasejs/10.12.0/firebase-messaging-compat.js");

firebase.initializeApp({
  apiKey: "AIzaSyBtXfoz2llJubP2rJl3fHIYlF9J53yboaI",
  authDomain: "push-notification-app-f2fed.firebaseapp.com",
  projectId: "push-notification-app-f2fed",
  storageBucket: "push-notification-app-f2fed.firebasestorage.app",
  messagingSenderId: "656080551475",
  appId: "1:656080551475:web:2143359bbaee870224ad46",
});

const messaging = firebase.messaging();

// ✅ Tab CLOSED/background ho tab FCM background notification
// macOS pe bhi kaam karta hai
messaging.onBackgroundMessage((payload) => {
  console.log("[SW] Background FCM message:", payload);

  const title = payload.notification?.title ?? "New Message";
  const body = payload.notification?.body ?? "";
  const senderId = payload.data?.senderId ?? "chat";

  // ✅ Duplicate check — same tag ki notification already hai toh replace hogi
  self.registration.showNotification(title, {
    body,
    icon: "/chat.png",
    tag: senderId,       // same sender ka sirf 1 notification rahega
    renotify: false,     // ✅ false — same tag pe dobara buzz nahi karega
    data: { senderId },
  });
});

// ✅ Tab OPEN ho tab — page.tsx postMessage bhejta hai yahan
// macOS Chrome/Safari dono pe properly kaam karta hai
self.addEventListener("message", (event) => {
  if (event.data?.type === "NEW_MESSAGE") {
    const { senderName, text, senderId } = event.data;

    self.registration.showNotification(senderName, {
      body: text,
      icon: "/chat.png",
      tag: senderId,
      renotify: false,   // ✅ Duplicate buzz nahi
      data: { senderId },
    });
  }
});

// Notification click — chat page pe le jao
self.addEventListener("notificationclick", (event) => {
  event.notification.close();
  event.waitUntil(
    clients
      .matchAll({ type: "window", includeUncontrolled: true })
      .then((clientList) => {
        for (const client of clientList) {
          if (client.url.includes("/chat") && "focus" in client) {
            return client.focus();
          }
        }
        if (clients.openWindow) return clients.openWindow("/chat");
      })
  );
});
