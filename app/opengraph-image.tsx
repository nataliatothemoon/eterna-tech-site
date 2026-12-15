import { ImageResponse } from "next/og";

export const alt = "ETERNA — A long-term institution for the world’s medicinal knowledge";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default function OpenGraphImage() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          background: "#060807",
          color: "#f5f0e4",
          padding: 72,
          fontFamily: "serif",
        }}
      >
        <div style={{ display: "flex", fontSize: 22, letterSpacing: 6, color: "#9db3a1" }}>
          A LONG-TERM KNOWLEDGE INSTITUTION
        </div>
        <div style={{ display: "flex", flexDirection: "column" }}>
          <div style={{ fontSize: 190, letterSpacing: 18, lineHeight: 1, fontWeight: 300 }}>ETERNA</div>
          <div style={{ marginTop: 28, fontSize: 36, color: "#c9c4b4", maxWidth: 900, lineHeight: 1.25 }}>
            Preserving, structuring and connecting the world’s medicinal knowledge across cultures and generations.
          </div>
        </div>
        <div style={{ display: "flex", justifyContent: "space-between", fontSize: 22, letterSpacing: 4, color: "#878473" }}>
          <span>ETERNALABS.TECH</span>
          <span>AI IS THE ENABLER. KNOWLEDGE IS THE FOUNDATION.</span>
        </div>
      </div>
    ),
    size,
  );
}
