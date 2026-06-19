import { ImageResponse } from "next/og";

export const size = { width: 180, height: 180 };
export const contentType = "image/png";

export default function AppleIcon() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          background: "linear-gradient(135deg, #3b7dd8, #2d6a5a)",
          color: "#ffffff",
          fontSize: 72,
          fontWeight: 700,
          fontFamily: "system-ui, sans-serif",
          borderRadius: 36,
        }}
      >
        AS
      </div>
    ),
    size
  );
}
