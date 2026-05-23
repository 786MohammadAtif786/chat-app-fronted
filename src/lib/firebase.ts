// import { initializeApp, getApps } from "firebase/app";
// import { getMessaging, getToken, onMessage } from "firebase/messaging";

// const firebaseConfig = {
// //   apiKey: process.env.NEXT_PUBLIC_FIREBASE_API_KEY,
// //   authDomain: process.env.NEXT_PUBLIC_FIREBASE_AUTH_DOMAIN,
// //   projectId: process.env.NEXT_PUBLIC_FIREBASE_PROJECT_ID,
// //   storageBucket: process.env.NEXT_PUBLIC_FIREBASE_STORAGE_BUCKET,
// //   messagingSenderId: process.env.NEXT_PUBLIC_FIREBASE_MESSAGING_SENDER_ID,
// //   appId: process.env.NEXT_PUBLIC_FIREBASE_APP_ID,
//  apiKey: "AIzaSyBtXfoz2llJubP2rJl3fHIYlF9J53yboaI",
//   authDomain: "push-notification-app-f2fed.firebaseapp.com",
//   projectId: "push-notification-app-f2fed",
//   storageBucket: "push-notification-app-f2fed.firebasestorage.app",
//   messagingSenderId: "656080551475",
//   appId: "1:656080551475:web:2143359bbaee870224ad46",
//   measurementId: "G-G0FG8QJN0W"
// };

// const app = getApps().length === 0 ? initializeApp(firebaseConfig) : getApps()[0];

// export const getMessagingInstance = () => {
//   if (typeof window === "undefined") return null;
//   return getMessaging(app);
// };

// export { getToken, onMessage };



// // import { initializeApp } from "firebase/app";
// // import { getAnalytics } from "firebase/analytics";
// // // TODO: Add SDKs for Firebase products that you want to use
// // // https://firebase.google.com/docs/web/setup#available-libraries

// // // Your web app's Firebase configuration
// // // For Firebase JS SDK v7.20.0 and later, measurementId is optional
// // const firebaseConfig = {
// //   apiKey: "AIzaSyBtXfoz2llJubP2rJl3fHIYlF9J53yboaI",
// //   authDomain: "push-notification-app-f2fed.firebaseapp.com",
// //   projectId: "push-notification-app-f2fed",
// //   storageBucket: "push-notification-app-f2fed.firebasestorage.app",
// //   messagingSenderId: "656080551475",
// //   appId: "1:656080551475:web:2143359bbaee870224ad46",
// //   measurementId: "G-G0FG8QJN0W"
// // };

// // // Initialize Firebase
// // const app = initializeApp(firebaseConfig);
// // const analytics = getAnalytics(app);



import { initializeApp, getApps } from "firebase/app";
import { getMessaging, getToken, onMessage } from "firebase/messaging";

const firebaseConfig = {
  apiKey: "AIzaSyBtXfoz2llJubP2rJl3fHIYlF9J53yboaI",
  authDomain: "push-notification-app-f2fed.firebaseapp.com",
  projectId: "push-notification-app-f2fed",
  storageBucket: "push-notification-app-f2fed.firebasestorage.app",
  messagingSenderId: "656080551475",
  appId: "1:656080551475:web:2143359bbaee870224ad46",
};

const app = getApps().length === 0 ? initializeApp(firebaseConfig) : getApps()[0];

export const getMessagingInstance = () => {
  if (typeof window === "undefined") return null;
  return getMessaging(app);
};

export { getToken, onMessage };