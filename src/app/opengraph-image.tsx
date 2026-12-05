import { ImageResponse } from "next/og";
import { portfolioConfig } from "@/config/portfolio";

export const alt = `${portfolioConfig.brand.name} — Frontend, React.js & Next.js Developer in Ahmedabad, India`;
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
          backgroundColor: "#fafaf8",
          color: "#151515",
          padding: "56px 64px",
          border: "1px solid #e2e2dc",
        }}
      >
        {/* Top Brand Bar */}
        <div
          style={{
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            borderBottom: "1px solid #e2e2dc",
            paddingBottom: "28px",
          }}
        >
          <div style={{ display: "flex", alignItems: "center", gap: "18px" }}>
            <div
              style={{
                width: "52px",
                height: "52px",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                backgroundColor: "#151515",
                color: "#fafaf8",
                fontSize: "20px",
                fontWeight: 700,
                letterSpacing: "0.08em",
              }}
            >
              {portfolioConfig.brand.monogram}
            </div>
            <div style={{ display: "flex", flexDirection: "column" }}>
              <span style={{ fontSize: "24px", fontWeight: 700 }}>
                {portfolioConfig.brand.name}
              </span>
              <span
                style={{
                  fontSize: "14px",
                  color: "#777777",
                  letterSpacing: "0.14em",
                  textTransform: "uppercase",
                  marginTop: "2px",
                }}
              >
                Ahmedabad, Gujarat, India
              </span>
            </div>
          </div>

          <div
            style={{
              display: "flex",
              alignItems: "center",
              gap: "10px",
              border: "1px solid #e2e2dc",
              backgroundColor: "#f1f1ed",
              padding: "10px 18px",
              fontSize: "14px",
              letterSpacing: "0.1em",
              textTransform: "uppercase",
              color: "#1447e6",
            }}
          >
            Available for Projects
          </div>
        </div>

        {/* Main Editorial Headline */}
        <div
          style={{
            display: "flex",
            flexDirection: "column",
            gap: "18px",
            marginTop: "12px",
            marginBottom: "12px",
          }}
        >
          <div
            style={{
              fontSize: "58px",
              fontWeight: 700,
              lineHeight: 1.08,
              letterSpacing: "-0.03em",
              display: "flex",
              flexDirection: "column",
            }}
          >
            <span>Frontend, React.js &amp;</span>
            <span style={{ color: "#1447e6" }}>Next.js Developer.</span>
          </div>

          <div
            style={{
              fontSize: "24px",
              lineHeight: 1.45,
              color: "#555555",
              maxWidth: "920px",
              display: "flex",
            }}
          >
            Building fast, thoughtful web and mobile experiences with React,
            Next.js, React Native, TypeScript &amp; WordPress.
          </div>
        </div>

        {/* Bottom Footer Strip */}
        <div
          style={{
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            borderTop: "1px solid #e2e2dc",
            paddingTop: "24px",
            fontSize: "16px",
            color: "#777777",
          }}
        >
          <span style={{ color: "#151515", fontWeight: 600 }}>
            {portfolioConfig.brand.siteUrl.replace(/^https?:\/\//, "")}
          </span>
          <span>Infinium Softech · Securli · ApexLancer AI · Yukticare</span>
        </div>
      </div>
    ),
    {
      ...size,
    }
  );
}
