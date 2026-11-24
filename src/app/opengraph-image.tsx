import { ImageResponse } from "next/og";

export const alt = "Answervio: AI receptionist for tradespeople. You're on the job. We're on the phone.";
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
          background: "#ffffff",
          color: "#0b1220",
          padding: "72px 80px",
          fontFamily: "sans-serif",
        }}
      >
        <div style={{ display: "flex", alignItems: "center", gap: 18 }}>
          <svg width="64" height="64" viewBox="0 0 32 32">
            <rect width="32" height="32" rx="9" fill="#0b1220" />
            <g transform="translate(5.2 6.4) scale(0.86)">
              <path
                d="M13.832 16.568a1 1 0 0 0 1.213-.303l.355-.465A2 2 0 0 1 17 15h3a2 2 0 0 1 2 2v3a2 2 0 0 1-2 2A18 18 0 0 1 2 4a2 2 0 0 1 2-2h3a2 2 0 0 1 2 2v3a2 2 0 0 1-.8 1.6l-.468.351a1 1 0 0 0-.292 1.233 14 14 0 0 0 6.392 6.384"
                fill="none"
                stroke="#ffffff"
                strokeWidth="2.4"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </g>
            <circle cx="23.2" cy="9" r="3.4" fill="#f2b33d" />
          </svg>
          <span style={{ fontSize: 40, fontWeight: 700 }}>Answervio</span>
        </div>
        <div style={{ display: "flex", flexDirection: "column" }}>
          <div style={{ fontSize: 92, fontWeight: 700, lineHeight: 1.04, letterSpacing: -3 }}>You&apos;re on the job.</div>
          <div style={{ fontSize: 92, fontWeight: 700, lineHeight: 1.04, letterSpacing: -3 }}>We&apos;re on the phone.</div>
          <div style={{ marginTop: 32, fontSize: 32, color: "#475467" }}>AI receptionist for tradespeople</div>
        </div>
        <div style={{ display: "flex", height: 10, width: 160, background: "#0b7a5c", borderRadius: 999 }} />
      </div>
    ),
    size,
  );
}
