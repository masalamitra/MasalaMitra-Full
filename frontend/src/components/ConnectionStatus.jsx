// frontend/src/components/ConnectionStatus.jsx
import React, { useEffect, useState } from "react";

const ConnectionStatus = () => {
  const [status, setStatus] = useState("checking");

  useEffect(() => {
    const checkConnection = async () => {
      try {
        const res = await fetch("/api/ads"); // proxy through vite.config.js
        if (res.ok) {
          setStatus("connected");
        } else {
          setStatus("error");
        }
      } catch (err) {
        setStatus("error");
      }
    };

    checkConnection();
    const interval = setInterval(checkConnection, 5000); // check every 5 seconds
    return () => clearInterval(interval);
  }, []);

  return (
    <div
      className={`fixed bottom-4 right-4 px-4 py-2 rounded-full text-white font-semibold shadow-lg transition-all ${
        status === "connected"
          ? "bg-green-500"
          : status === "error"
          ? "bg-red-500"
          : "bg-gray-400"
      }`}
    >
      {status === "connected"
        ? "✅ Backend Connected"
        : status === "error"
        ? "❌ Backend Offline"
        : "⏳ Checking..."}
    </div>
  );
};

export default ConnectionStatus;
