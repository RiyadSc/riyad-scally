import { ImageResponse } from "next/og";

export const alt =
  "Riyad Scally — Founder, Builder, Babson College";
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
          background: "#070706",
          color: "#F2EDE2",
          padding: "72px 80px",
          fontFamily: "Georgia, serif",
        }}
      >
        <div
          style={{
            display: "flex",
            justifyContent: "space-between",
            width: "100%",
            fontSize: 18,
            letterSpacing: "0.18em",
            textTransform: "uppercase",
            color: "#B8B0A1",
            fontFamily: "ui-monospace, monospace",
          }}
        >
          <span>Riyad Scally</span>
          <span>Founder / Builder</span>
        </div>

        <div
          style={{
            display: "flex",
            flexDirection: "column",
            width: "100%",
          }}
        >
          <div
            style={{
              display: "flex",
              fontSize: 132,
              lineHeight: 0.82,
              letterSpacing: "-0.06em",
              fontWeight: 500,
            }}
          >
            RIYAD
          </div>
          <div
            style={{
              display: "flex",
              fontSize: 132,
              lineHeight: 0.82,
              letterSpacing: "-0.06em",
              fontWeight: 500,
              paddingLeft: 96,
            }}
          >
            SCALLY
            <span style={{ color: "#C8A96A" }}>.</span>
          </div>
        </div>

        <div
          style={{
            display: "flex",
            justifyContent: "space-between",
            alignItems: "flex-end",
            width: "100%",
            fontSize: 22,
            letterSpacing: "0.14em",
            textTransform: "uppercase",
            color: "#706A5E",
            fontFamily: "ui-monospace, monospace",
          }}
        >
          <span>Babson College</span>
          <span style={{ color: "#C8A96A" }}>Built by a founder who ships</span>
        </div>
      </div>
    ),
    { ...size },
  );
}
