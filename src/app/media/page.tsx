"use client";

export default function MediaPage() {
  return (
    <div style={{ padding: 20 }}>
      <h1>Media</h1>
      <p>
        Aquí se mostrarían los videos almacenados en la nube institucional, con
        reproducción embebida y URL firmada.
      </p>

      <div
        style={{
          marginTop: 20,
          width: "100%",
          height: 200,
          background: "#ddd",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
        }}
      >
        <p>Simulación del reproductor de video</p>
      </div>
    </div>
  );
}
