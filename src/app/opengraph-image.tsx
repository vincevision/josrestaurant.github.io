import { ImageResponse } from "next/og";

export const alt = "Jo's — Taste of Cameroon, in Nairobi";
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
          position: "relative",
          overflow: "hidden",
          background: "#0B3D2E",
          color: "#FFF8EC",
          fontFamily: "Georgia, serif",
        }}
      >
        <div style={{ position: "absolute", inset: 0, opacity: 0.09, backgroundImage: "linear-gradient(45deg, transparent 47%, #F2B705 48%, #F2B705 52%, transparent 53%), linear-gradient(-45deg, transparent 47%, #F2B705 48%, #F2B705 52%, transparent 53%)", backgroundSize: "72px 72px" }} />
        <div style={{ display: "flex", flexDirection: "column", justifyContent: "space-between", width: "100%", padding: "64px 72px", position: "relative" }}>
          <div style={{ display: "flex", alignItems: "center", gap: 20, color: "#F2B705", fontSize: 54, fontWeight: 700 }}>Jo&apos;s <span style={{ display: "flex", width: 54, height: 2, background: "#F2B705" }} /></div>
          <div style={{ display: "flex", flexDirection: "column", gap: 18 }}>
            <div style={{ display: "flex", flexDirection: "column", fontSize: 76, lineHeight: 1.02, letterSpacing: -3, maxWidth: 900 }}><span>Cameroonian soul.</span><span>Nairobi heart.</span></div>
            <div style={{ fontFamily: "Arial, sans-serif", fontSize: 24, letterSpacing: 5, textTransform: "uppercase", color: "#F2B705" }}>Taste of Cameroon, in Nairobi</div>
          </div>
          <div style={{ display: "flex", justifyContent: "space-between", fontFamily: "Arial, sans-serif", fontSize: 18, color: "rgba(255,248,236,.65)" }}>
            <span>M Square Mall · Lavington</span><span>+254 184 650 074</span>
          </div>
        </div>
      </div>
    ),
    size,
  );
}
