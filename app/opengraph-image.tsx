import { ImageResponse } from "next/og";

export const runtime = "edge";
export const alt = "Ajay Pal Rawat - Full-Stack & AI Developer";
export const size = {
  width: 1200,
  height: 630,
};
export const contentType = "image/png";

export default async function Image() {
  return new ImageResponse(
    (
      <div
        style={{
          background: "linear-gradient(135deg, #0563bb 0%, #023e7d 100%)",
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          justifyContent: "center",
          fontFamily: "system-ui",
          color: "white",
        }}
      >
        <div
          style={{
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
            justifyContent: "center",
            padding: "40px",
          }}
        >
          <h1
            style={{
              fontSize: "80px",
              fontWeight: "bold",
              margin: "0",
              padding: "0",
              marginBottom: "20px",
            }}
          >
            Ajay Pal Rawat
          </h1>
          <p
            style={{
              fontSize: "36px",
              margin: "0",
              padding: "0",
              opacity: 0.9,
              marginBottom: "10px",
            }}
          >
            Full-Stack & AI Developer
          </p>
          <p
            style={{
              fontSize: "28px",
              margin: "0",
              padding: "0",
              opacity: 0.8,
            }}
          >
            MERN Stack | AI Integration | LangChain | Azure AI
          </p>
        </div>
        <div
          style={{
            position: "absolute",
            bottom: "40px",
            display: "flex",
            alignItems: "center",
            fontSize: "24px",
            opacity: 0.9,
          }}
        >
          ajay-pal-rawat.vercel.app
        </div>
      </div>
    ),
    {
      ...size,
    }
  );
}
