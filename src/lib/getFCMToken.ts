// import { getMessagingInstance, getToken } from "./firebase";

// export async function getFCMToken(): Promise<string | null> {
//   try {
//     // Service Worker register karo
//     const registration = await navigator.serviceWorker.register("/sw.js");

//     const messaging = getMessagingInstance();
//     if (!messaging) return null;

//     const token = await getToken(messaging, {
//       vapidKey: "BHJOet2ryDmjH5ildaZzPuj-zJcaEJ62oVH_cMm8FpSBhflpB6cS5nMpNOH4t9FjLSs0B3rvHzWkLsgzGx-QdiA",
//       serviceWorkerRegistration: registration,
//     });

//     return token;
//   } catch (error) {
//     console.error("FCM Token error:", error);
//     return null;
//   }
// }



import { getMessagingInstance, getToken } from "./firebase";

export async function getFCMToken(): Promise<string | null> {
  try {
    const registration = await navigator.serviceWorker.register("/sw.js", {
      scope: "/",
    });

    const messaging = getMessagingInstance();
    if (!messaging) return null;

    const token = await getToken(messaging, {
      vapidKey: "BHJOet2ryDmjH5ildaZzPuj-zJcaEJ62oVH_cMm8FpSBhflpB6cS5nMpNOH4t9FjLSs0B3rvHzWkLsgzGx-QdiA",
      serviceWorkerRegistration: registration,
    });

    console.log("[FCM] Token:", token);
    return token;
  } catch (error) {
    console.error("[FCM] Token error:", error);
    return null;
  }
}