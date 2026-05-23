
import { useEffect, useCallback } from "react";

export function useServiceWorker() {
  useEffect(() => {
    if (typeof window === "undefined") return;
    if (!("serviceWorker" in navigator)) return;

    const initSW = async () => {
      // STEP 1: Pehle permission maango
      let permission = Notification.permission;

      if (permission === "default") {
        permission = await Notification.requestPermission();
      }

      console.log("[SW] Notification permission:", permission);

      if (permission !== "granted") {
        console.warn("[SW] Permission denied - notifications nahi aayengi");
        return;
      }

      // STEP 2: Permission mili - ab SW register karo
      try {
        const reg = await navigator.serviceWorker.register("/sw.js", {
          scope: "/",
        });

        // SW activate hone ka wait karo
        if (reg.installing) {
          await new Promise<void>((resolve) => {
            reg.installing!.addEventListener("statechange", (e) => {
              if ((e.target as ServiceWorker).state === "activated") {
                resolve();
              }
            });
          });
        }

        console.log("[SW] Registered + Active:", reg.scope);
      } catch (err) {
        console.error("[SW] Registration failed:", err);
      }
    };

    initSW();
  }, []);

  const notifyServiceWorker = useCallback(
    async ({
      senderName,
      text,
      senderId,
    }: {
      senderName: string;
      text: string;
      senderId: string;
    }) => {
      if (typeof window === "undefined") return;
      if (!("Notification" in window)) return;

      // Permission check
      if (Notification.permission !== "granted") {
        // Last try - permission maango
        const p = await Notification.requestPermission();
        if (p !== "granted") return;
      }

      try {
        const reg = await navigator.serviceWorker.getRegistration();

        if (reg) {
          // SW ke through notification - cross tab/window kaam karega
          reg.showNotification(senderName, {
            body: text,
            icon: "/chat.png",
            tag: senderId,
          });
        } else if (!document.hasFocus()) {
          // Fallback - direct notification
          new Notification(senderName, {
            body: text,
            icon: "/chat.png",
            tag: senderId,
          });
        }
      } catch (err) {
        console.error("[SW] Notification error:", err);
      }
    },
    []
  );

  return { notifyServiceWorker };
}