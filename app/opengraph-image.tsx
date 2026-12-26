
import { ImageResponse } from "next/og";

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
          backgroundColor: "#09090b",
          color: "#fafafa",
          padding: "80px",
          fontFamily: "sans-serif",
        }}
      >
        <div
          style={{
            display: "flex",
            fontSize: 24,
            letterSpacing: 4,
            color: "#a1a1aa",
          }}
        >
          SOFTWARE DEVELOPER
        </div>

        <div
          style={{
            display: "flex",
            flexDirection: "column",
          }}
        >
          <div
            style={{
              fontSize: 96,
              fontWeight: 700,
              letterSpacing: -5,
            }}
          >
            Kanak Chouhan.
          </div>

          <div
            style={{
              fontSize: 34,
              color: "#a1a1aa",
              marginTop: 24,
            }}
          >
            Building modern digital experiences.
          </div>
        </div>

        <div
          style={{
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
            borderTop: "1px solid #3f3f46",
            paddingTop: 32,
            fontSize: 24,
            color: "#a1a1aa",
          }}
        >
          <span>Next.js · Node.js · React · TypeScript · TailwindCSS · PostgreSQL</span>
          <span>KC.</span>
        </div>
      </div>
    ),
    size
  );
}
