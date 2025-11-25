import "./globals.css";
import Link from "next/link";

export const metadata = {
  title: "Demo SRS",
  description: "Proyecto Procesos",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="es">
      <body>
        {/* Menú global */}
        <nav style={{ display: "flex", gap: "20px", padding: "10px 20px", background: "#0b0e1a" }}>
          <Link href="/" style={{ color: "white" }}>Inicio</Link>

          <Link href="/inventario" style={{ color: "white" }}>Inventario</Link>
          <Link href="/monitoreo" style={{ color: "white" }}>Monitoreo</Link>
          <Link href="/reservas" style={{ color: "white" }}>Reservas</Link>
          <Link href="/media" style={{ color: "white" }}>Media</Link>
        </nav>


        <main style={{ padding: "20px" }}>{children}</main>
      </body>
    </html>
  );
}
