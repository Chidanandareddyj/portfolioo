import { ImageResponse } from "next/og";

export const alt = "Chidananda Reddy - Full Stack Engineer";
export const size = {
  width: 1200,
  height: 630,
};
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
          backgroundColor: "#f5f3eb",
          color: "#2c3e35",
          padding: "72px 80px",
        }}
      >
        <div
          style={{
            display: "flex",
            fontSize: 28,
            letterSpacing: 2,
            textTransform: "uppercase",
            color: "#4a5d23",
          }}
        >
          chidanandareddy.tech
        </div>
        <div style={{ display: "flex", flexDirection: "column" }}>
          <div
            style={{
              display: "flex",
              fontSize: 72,
              lineHeight: 1.05,
              color: "#2c3e35",
            }}
          >
            Chidananda Reddy
          </div>
          <div
            style={{
              display: "flex",
              marginTop: 20,
              fontSize: 36,
              color: "#4a5d23",
            }}
          >
            Full Stack Engineer
          </div>
        </div>
      </div>
    ),
    { ...size },
  );
}
