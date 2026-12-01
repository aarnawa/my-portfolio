import { ImageResponse } from "next/og";

export const size = { width: 1200, height: 630 };
export const contentType = "image/png";
export const alt = "Aarnawa Koirala";

export default function OpengraphImage() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "center",
          gap: 28,
          padding: "0 96px",
          background: "#f1f2f4",
          color: "#1a1b1e",
          fontFamily: "sans-serif",
        }}
      >
        <div style={{ display: "flex", fontSize: 104, fontWeight: 800, letterSpacing: "-0.04em" }}>
          Aarnawa Koirala
        </div>
        <div style={{ display: "flex", fontSize: 36, color: "#4e5054", maxWidth: 900, lineHeight: 1.4 }}>
          I’m constantly building something new. Interested in healthcare
          technology and systems overall. Favorite language: Rust.
        </div>
      </div>
    ),
    size
  );
}
