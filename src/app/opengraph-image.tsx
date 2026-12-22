import { ImageResponse } from "next/og";

export const alt = "Mouhammad Ndour — Développeur Full-Stack";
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
          padding: "72px",
          backgroundColor: "#481922",
          color: "#ffffff",
          fontFamily: "sans-serif",
        }}
      >
        <div
          style={{
            display: "flex",
            alignItems: "center",
            gap: "24px",
          }}
        >
          <div
            style={{
              width: "84px",
              height: "84px",
              borderRadius: "9999px",
              backgroundColor: "#ffffff",
              color: "#481922",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              fontSize: "46px",
              fontWeight: 700,
            }}
          >
            M
          </div>
          <span style={{ fontSize: "28px", opacity: 0.9 }}>
            Rufisque (Sénégal)
          </span>
        </div>

        <div style={{ display: "flex", flexDirection: "column", gap: "20px" }}>
          <div style={{ fontSize: "68px", fontWeight: 700, lineHeight: 1.05 }}>
            Mouhammad Ndour
          </div>
          <div style={{ fontSize: "38px", fontWeight: 500, opacity: 0.92 }}>
            Développeur Full-Stack
          </div>
          <div style={{ fontSize: "26px", opacity: 0.8 }}>
            Spring Boot · Angular · Next.js · Laravel
          </div>
        </div>
      </div>
    ),
    {
      ...size,
    }
  );
}
