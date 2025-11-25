"use client";

import { useEffect, useState } from "react";

interface Telemetry {
  id: string;
  lat: number;
  lon: number;
  battery: number;
  timestamp: string;
}

export default function MonitoreoPage() {
  const [devices, setDevices] = useState<Telemetry[]>([]);

  // Simulación de telemetría cada 5 s
  useEffect(() => {
    const interval = setInterval(() => {
      const fakeData: Telemetry[] = [
        {
          id: "2353",
          lat: 4.65644,
          lon: -74.07546,
          battery: 100,
          timestamp: new Date().toLocaleTimeString(),
        },
        {
          id: "5458",
          lat: 4.65586,
          lon: -74.07710,
          battery: 99,
          timestamp: new Date().toLocaleTimeString(),
        },
        {
          id: "73",
          lat: 4.65153,
          lon: -74.07427,
          battery: 99,
          timestamp: new Date().toLocaleTimeString(),
        },
      ];

      setDevices(fakeData);
    }, 5000);

    return () => clearInterval(interval);
  }, []);

  return (
    <div className="p-8">
      <h1 className="text-3xl font-bold text-white mb-6">
        Monitoreo en tiempo casi real
      </h1>

      <div className="space-y-6">

        {devices.map((d) => (
          <div
            key={d.id}
            className="bg-[#111827] text-gray-200 p-6 rounded-xl shadow-md border border-gray-700"
          >
            <h2 className="text-xl font-semibold mb-2">
              Dispositivo: {d.id}
            </h2>

            <p className="text-gray-400">Latitud: {d.lat}</p>
            <p className="text-gray-400">Longitud: {d.lon}</p>
            <p className="text-gray-400">Batería: {d.battery}%</p>
            <p className="text-gray-500 text-sm">
              Última actualización: {d.timestamp}
            </p>
          </div>
        ))}

      </div>
    </div>
  );
}
