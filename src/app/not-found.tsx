import Link from "next/link";

export default function NotFound() {
  return (
    <main
      style={{
        display: "grid",
        gap: "1rem",
        minHeight: "100dvh",
        placeContent: "center",
        padding: "2rem",
        textAlign: "center",
      }}
    >
      <p style={{ margin: 0, color: "#0f766e", fontWeight: 800 }}>404</p>
      <h1 style={{ margin: 0 }}>No encontramos esta ruta</h1>
      <p style={{ margin: 0, color: "#475569" }}>
        El artículo solicitado no forma parte de este ejemplo.
      </p>
      <Link href="/" style={{ color: "#0f766e", fontWeight: 700 }}>
        Volver al inicio
      </Link>
    </main>
  );
}
