import { ImageResponse } from "next/og";

export const alt = "Eli Mishriki — Systems Engineer";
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
          background: "#0b1017",
          color: "#f4f1ea",
          padding: "76px 84px",
          fontFamily: "Arial, sans-serif",
        }}
      >
        <div
          style={{
            position: "absolute",
            width: 620,
            height: 620,
            borderRadius: 620,
            right: -120,
            top: -170,
            background:
              "radial-gradient(circle, rgba(111,145,255,.34), rgba(11,16,23,0) 66%)",
          }}
        />
        <div
          style={{
            position: "absolute",
            inset: 0,
            opacity: 0.22,
            backgroundImage:
              "linear-gradient(rgba(255,255,255,.08) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,.08) 1px, transparent 1px)",
            backgroundSize: "56px 56px",
          }}
        />
        <div
          style={{
            display: "flex",
            flexDirection: "column",
            justifyContent: "space-between",
            width: "100%",
          }}
        >
          <div
            style={{
              display: "flex",
              alignItems: "center",
              gap: 16,
              fontSize: 24,
              letterSpacing: 2,
              textTransform: "uppercase",
            }}
          >
            <span
              style={{
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                width: 52,
                height: 52,
                border: "1px solid #5fd2c9",
                borderRadius: 12,
                color: "#5fd2c9",
                fontWeight: 700,
              }}
            >
              EM
            </span>
            Eli Mishriki
          </div>
          <div style={{ display: "flex", flexDirection: "column", gap: 20 }}>
            <div
              style={{
                fontSize: 88,
                lineHeight: 0.94,
                letterSpacing: -5,
                fontWeight: 650,
              }}
            >
              Systems Engineer
            </div>
            <div
              style={{
                display: "flex",
                fontSize: 28,
                color: "#b9c2ce",
                gap: 18,
              }}
            >
              <span>Infrastructure</span>
              <span style={{ color: "#5fd2c9" }}>·</span>
              <span>Automation</span>
              <span style={{ color: "#5fd2c9" }}>·</span>
              <span>Applied AI</span>
            </div>
          </div>
          <div style={{ display: "flex", justifyContent: "space-between" }}>
            <span style={{ fontSize: 22, color: "#929eab" }}>San Diego, CA</span>
            <span style={{ fontSize: 22, color: "#5fd2c9" }}>mishriki.org</span>
          </div>
        </div>
      </div>
    ),
    size,
  );
}
