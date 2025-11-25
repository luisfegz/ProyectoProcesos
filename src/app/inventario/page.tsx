"use client";

import { useStore } from "@/lib/store";
import { useState } from "react";

export default function InventarioPage() {
  const addDevice = useStore((state) => state.addDevice);
  const devices = useStore((state) => state.devices);

  const [error, setError] = useState("");

  const [form, setForm] = useState({
    id: "",
    type: "robot",
    battery: 100,
    status: "activo",
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setError("");

    // Validación: ID duplicado
    if (devices.some((d) => d.id === form.id)) {
      setError("⚠️ Ya existe un dispositivo con ese ID.");
      return;
    }

    addDevice({
      id: form.id,
      type: form.type as "robot" | "drone",
      battery: Number(form.battery),
      status: form.status as "activo" | "inactivo" | "mantenimiento",
    });

    setForm({
      id: "",
      type: "robot",
      battery: 100,
      status: "activo",
    });
  };

  return (
    <div style={{ padding: 20 }}>
      <h1 style={{ fontSize: 28, marginBottom: 10 }}>Inventario</h1>

      {/* FORMULARIO */}
      <form
        onSubmit={handleSubmit}
        style={{ display: "flex", gap: 10, marginBottom: 20 }}
      >
        <input
          placeholder="ID del dispositivo"
          value={form.id}
          onChange={(e) => setForm({ ...form, id: e.target.value })}
          required
        />

        <select
          value={form.type}
          onChange={(e) => setForm({ ...form, type: e.target.value })}
        >
          <option value="robot">Robot</option>
          <option value="drone">Dron</option>
        </select>

        <input
          type="number"
          min="0"
          max="100"
          placeholder="Batería %"
          value={form.battery}
          onChange={(e) =>
            setForm({ ...form, battery: Number(e.target.value) })
          }
          required
        />

        <select
          value={form.status}
          onChange={(e) => setForm({ ...form, status: e.target.value })}
        >
          <option value="activo">Activo</option>
          <option value="inactivo">Inactivo</option>
          <option value="mantenimiento">Mantenimiento</option>
        </select>

        <button type="submit">Agregar</button>
      </form>

      {/* ERROR */}
      {error && (
        <p style={{ color: "red", marginBottom: 10 }}>
          <strong>{error}</strong>
        </p>
      )}

      {/* LISTA / TABLA */}
      <h2 style={{ fontSize: 22, marginBottom: 10 }}>Lista de dispositivos</h2>

      {devices.length === 0 ? (
        <p>No hay dispositivos registrados.</p>
      ) : (
        <table className="w-full mt-4 border border-slate-700 rounded-lg overflow-hidden">
          <thead className="bg-slate-800 text-slate-200">
            <tr>
              <th className="px-4 py-2 text-left">ID</th>
              <th className="px-4 py-2 text-left">Tipo</th>
              <th className="px-4 py-2 text-left">Batería</th>
              <th className="px-4 py-2 text-left">Estado</th>
            </tr>
          </thead>

          <tbody>
            {devices.map((d) => (
              <tr
                key={d.id}
                className="border-t border-slate-700 hover:bg-slate-800/40 transition-colors"
              >
                <td className="px-4 py-2 text-slate-100">{d.id}</td>
                <td className="px-4 py-2 text-slate-100">{d.type}</td>
                <td className="px-4 py-2 text-slate-100">{d.battery}%</td>
                <td className="px-4 py-2 text-slate-100">{d.status}</td>
              </tr>
            ))}
          </tbody>
        </table>
      )}
    </div>
  );
}

const th: React.CSSProperties = {
  border: "1px solid #ccc",
  padding: "8px",
  textAlign: "left",
};

const td: React.CSSProperties = {
  border: "1px solid #ccc",
  padding: "8px",
};
