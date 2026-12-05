import { ImageResponse } from "next/og";

export const alt = "KinTech - Ideas into digital reality";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default function OpenGraphImage() {
  return new ImageResponse(
    <div
      style={{
        alignItems: "center",
        background: "#0A1F1C",
        color: "#F2F6F4",
        display: "flex",
        height: "100%",
        justifyContent: "center",
        overflow: "hidden",
        position: "relative",
        width: "100%",
      }}
    >
      <div
        style={{
          border: "1px solid #1C4A42",
          borderRadius: 36,
          display: "flex",
          flexDirection: "column",
          margin: 64,
          padding: 72,
          width: "100%",
        }}
      >
        <div style={{ color: "#C6FF3D", display: "flex", fontSize: 34 }}>
          KinTech
        </div>
        <div
          style={{
            display: "flex",
            fontSize: 76,
            letterSpacing: -4,
            lineHeight: 1.08,
            marginTop: 56,
            maxWidth: 920,
          }}
        >
          Ideas into digital reality.
        </div>
        <div
          style={{
            color: "#9DB5AF",
            display: "flex",
            fontSize: 28,
            marginTop: 32,
          }}
        >
          Strategy · Design · Engineering
        </div>
      </div>
      <div
        style={{
          background: "#C6FF3D",
          borderRadius: 999,
          display: "flex",
          height: 160,
          opacity: 0.08,
          position: "absolute",
          right: -40,
          top: -40,
          width: 160,
        }}
      />
    </div>,
    size,
  );
}
