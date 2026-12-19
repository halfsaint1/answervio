import { ImageResponse } from "next/og";

export const alt = "Answervio. AI call answering for UK tradespeople.";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default function OpengraphImage() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          background: "#f8f8f0",
          color: "#103d34",
          padding: "72px 80px",
          fontFamily: "sans-serif",
        }}
      >
        <div style={{ display: "flex", alignItems: "center", gap: 18 }}>
          <svg width="64" height="58" viewBox="0 0 48 44" fill="none">
            <path
              stroke="#103d34"
              strokeWidth="6.8"
              strokeLinecap="round"
              d="M4 36 14 13C18 3 27 4 29 14L33 30C35 39 41 38 44 30M31 24C29 16 17 17 16 28C15 39 28 40 32 28"
            />
            <path stroke="#eba526" strokeWidth="4.5" strokeLinecap="round" d="m36 10 3-5m1 12 5-2" />
          </svg>
          <span style={{ fontSize: 52, fontWeight: 700, letterSpacing: -2.8 }}>answervio</span>
        </div>
        <div style={{ display: "flex", flexDirection: "column" }}>
          <div style={{ fontSize: 82, fontWeight: 700, lineHeight: 1.06, letterSpacing: -2.8 }}>
            AI call answering for UK trades
          </div>
          <div style={{ marginTop: 28, fontSize: 34, color: "#405c55" }}>
            Try it free for 7 days · No card needed · Keep your number
          </div>
        </div>
        <div style={{ display: "flex", height: 12, width: 180, background: "#ffbf3d", borderRadius: 999 }} />
      </div>
    ),
    size,
  );
}
