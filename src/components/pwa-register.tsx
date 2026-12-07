"use client";

import { useEffect, useState } from "react";
import { basePath, withBasePath } from "@/lib/path";

export function PwaRegister() {
  const [offlineReady, setOfflineReady] = useState(false);

  useEffect(() => {
    if (process.env.NODE_ENV !== "production" || !("serviceWorker" in navigator)) return;

    const register = async () => {
      try {
        await navigator.serviceWorker.register(withBasePath("/sw.js"), { scope: `${basePath}/` });
        await navigator.serviceWorker.ready;
        setOfflineReady(Boolean(navigator.serviceWorker.controller));
      } catch {
        // The menu remains fully usable online if service workers are unavailable.
      }
    };

    void register();
  }, []);

  if (!offlineReady) return null;
  return <span className="hidden">Menu available offline</span>;
}

export function useOnlineStatus() {
  const [online, setOnline] = useState(true);

  useEffect(() => {
    const update = () => setOnline(navigator.onLine);
    update();
    window.addEventListener("online", update);
    window.addEventListener("offline", update);
    return () => {
      window.removeEventListener("online", update);
      window.removeEventListener("offline", update);
    };
  }, []);

  return online;
}
