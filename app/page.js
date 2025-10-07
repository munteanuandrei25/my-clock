'use client';

import { useEffect, useState } from "react";

export default function Home() {
  const [time, setTime] = useState("");
  const [timezone, setTimezone] = useState("");

  useEffect(() => {
    // Detect user's local timezone
    const tz = Intl.DateTimeFormat().resolvedOptions().timeZone;
    setTimezone(tz);

    const updateTime = () => {
      const now = new Date();
      setTime(now.toLocaleTimeString([], {
        hour: "2-digit",
        minute: "2-digit",
        second: "2-digit",
      }));
    };

    updateTime(); // update immediately
    const interval = setInterval(updateTime, 1000);
    return () => clearInterval(interval);
  }, []);

  return (
    <main className="flex flex-col items-center justify-center min-h-screen bg-gray-900 text-white p-8">
      <h1 className="text-5xl font-bold mb-6">🕒 Local Time Clock</h1>
      <div className="text-6xl font-mono mb-3">{time}</div>
      <div className="text-lg text-gray-400">{timezone}</div>
      <footer className="mt-10 text-gray-500 text-sm">
        Made with ❤️ using Next.js + Tailwind CSS
      </footer>
    </main>
  );
}
