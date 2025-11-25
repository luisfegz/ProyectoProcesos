"use client";

import { useState } from "react";
import { useStore } from "@/lib/store";

export default function ReservasPage() {
  const devices = useStore((s) => s.devices);
  const addReservation = useStore((s) => s.addReservation);
  const reservations = useStore((s) => s.reservations);

  const [form, setForm] = useState({
    id: "",
    deviceId: "",
    type: "traslado",
    start: "",
    end: "",
  });

  const [msg, setMsg] = useState<{ ok: boolean; text: string } | null>(null);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    if (!form.deviceId) {
      setMsg({ ok: false, text: "Selecciona un dispositivo" });
      return;
    }

    const result = addReservation({
      id: crypto.randomUUID(),
      deviceId: form.deviceId,
      type: form.type as "traslado" | "grabacion",
      start: form.start,
      end: form.end,
      status: "creada",
    });

    if (!result.ok) {
      setMsg({ ok: false, text: result.error! });
    } else {
      setMsg({ ok: true, text: "Reserva creada correctamente" });
      setForm({
        id: "",
        deviceId: "",
        type: "traslado",
        start: "",
        end: "",
      });
    }
  };

  return (
    <div style={{ padding: 20 }}>
      <h1>Reservas</h1>

      {/* Mensaje */}
      {msg && (
        <div
          style={{
            padding: 10,
            marginBottom: 15,
            borderRadius: 6,
            background: msg.ok ? "#b7ffcf" : "#3f1313",
          }}
        >
          {msg.text}
        </div>
      )}

      {/* Formulario */}
      <form
        onSubmit={handleSubmit}
        style={{ display: "flex", flexDirection: "column", gap: 10, maxWidth: 420 }}
      >
        <label>Dispositivo</label>
        <select
          value={form.deviceId}
          onChange={(e) => setForm({ ...form, deviceId: e.target.value })}
          required
        >
          <option value="">Seleccione un dispositivo</option>
          {devices.map((d) => (
            <option key={d.id} value={d.id}>
              {d.id} — {d.type}
            </option>
          ))}
        </select>

        <label>Tipo de servicio</label>
        <select
          value={form.type}
          onChange={(e) => setForm({ ...form, type: e.target.value })}
        >
          <option value="traslado">Traslado</option>
          <option value="grabacion">Grabación</option>
        </select>

        <label>Inicio</label>
        <input
          type="datetime-local"
          value={form.start}
          onChange={(e) => setForm({ ...form, start: e.target.value })}
          required
        />

        <label>Fin</label>
        <input
          type="datetime-local"
          value={form.end}
          onChange={(e) => setForm({ ...form, end: e.target.value })}
          required
        />

        <button type="submit">Crear reserva</button>
      </form>

      {/* Lista de reservas */}
      <h2 style={{ marginTop: 30 }}>Reservas creadas</h2>
      <ul>
        {reservations.map((r) => (
          <li key={r.id} style={{ marginBottom: 8 }}>
            <strong>{r.deviceId}</strong> — {r.type} <br />
            {r.start} → {r.end}
          </li>
        ))}
      </ul>
    </div>
  );
}
