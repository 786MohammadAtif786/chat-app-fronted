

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