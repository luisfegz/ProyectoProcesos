"use client";

import Link from "next/link";

export default function HomePage() {
  return (
    <div
      style={{
        padding: 40,
        fontFamily: "Arial, sans-serif",
      }}
    >
      <h1 style={{ fontSize: "2rem", marginBottom: 20 }}>
        Sistema Centralizado — Demo
      </h1>
      <p style={{ marginBottom: 30, maxWidth: 600 }}>
        Esta es una demostración del Sistema Centralizado de Gestión de flota
        (robots y drones). Aquí se muestran las funcionalidades clave del SRS:
        inventario, reservas, monitoreo y media.
      </p>

      <div
        style={{
          display: "grid",
          gridTemplateColumns: "repeat(auto-fit, minmax(220px, 1fr))",
          gap: 20,
          marginTop: 20,
        }}
      >
        {/* Card 1 */}
        <Link href="/inventario" style={{ textDecoration: "none" }}>
          <div
            style={{
              border: "1px solid #ddd",
              borderRadius: 8,
              padding: 20,
              background: "white",
              cursor: "pointer",
              transition: "0.2s",
            }}
            onMouseEnter={(e) => (e.currentTarget.style.background = "#f5f5f5")}
            onMouseLeave={(e) => (e.currentTarget.style.background = "white")}
          >
            <h2 style={{ marginBottom: 10 }}>Inventario</h2>
            <p style={{ color: "#666" }}>
              Registrar y visualizar robots/drones del sistema.
            </p>
          </div>
        </Link>

        {/* Card 2 */}
        <Link href="/reservas" style={{ textDecoration: "none" }}>
          <div
            style={{
              border: "1px solid #ddd",
              borderRadius: 8,
              padding: 20,
              background: "white",
              cursor: "pointer",
              transition: "0.2s",
            }}
            onMouseEnter={(e) => (e.currentTarget.style.background = "#f5f5f5")}
            onMouseLeave={(e) => (e.currentTarget.style.background = "white")}
          >
            <h2 style={{ marginBottom: 10 }}>Reservas</h2>
            <p style={{ color: "#666" }}>
              Crear reservas sin solape para cualquier dispositivo.
            </p>
          </div>
        </Link>

        {/* Card 3 */}
        <Link href="/monitoreo" style={{ textDecoration: "none" }}>
          <div
            style={{
              border: "1px solid #ddd",
              borderRadius: 8,
              padding: 20,
              background: "white",
              cursor: "pointer",
              transition: "0.2s",
            }}
            onMouseEnter={(e) => (e.currentTarget.style.background = "#f5f5f5")}
            onMouseLeave={(e) => (e.currentTarget.style.background = "white")}
          >
            <h2 style={{ marginBottom: 10 }}>Monitoreo</h2>
            <p style={{ color: "#666" }}>
              Visualizar el estado y ubicación de cada dispositivo.
            </p>
          </div>
        </Link>

        {/* Card 4 — Media */}
        <Link href="/media" style={{ textDecoration: "none" }}>
          <div
            style={{
              border: "1px solid #ddd",
              borderRadius: 8,
              padding: 20,
              background: "white",
              cursor: "pointer",
              transition: "0.2s",
            }}
            onMouseEnter={(e) => (e.currentTarget.style.background = "#f5f5f5")}
            onMouseLeave={(e) => (e.currentTarget.style.background = "white")}
          >
            <h2 style={{ marginBottom: 10 }}>Media</h2>
            <p style={{ color: "#666" }}>
              Reproducir videos simulado asociados a servicios.
            </p>
          </div>
        </Link>
      </div>
    </div>
  );
}
