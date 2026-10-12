import { ImageResponse } from "next/og";
import { profile } from "@/data/profile";

export const alt = `${profile.name} · ${profile.role} & ${profile.secondaryRole}`;
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default function Image() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          backgroundColor: "#ffffff",
          padding: "72px",
          position: "relative",
          fontFamily: "sans-serif",
        }}
      >
        <div
          style={{
            display: "flex",
            alignItems: "center",
            gap: "20px",
          }}
        >
          <div
            style={{
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              width: "68px",
              height: "68px",
              borderRadius: "16px",
              backgroundColor: "#09090b",
              color: "#fafafa",
              fontSize: "24px",
              fontWeight: 700,
            }}
          >
            {profile.initials}
          </div>
          <div style={{ display: "flex", flexDirection: "column" }}>
            <div style={{ color: "#09090b", fontSize: "26px", fontWeight: 600 }}>
              {profile.name}
            </div>
            <div
              style={{
                color: "#71717a",
                fontSize: "17px",
                letterSpacing: "2px",
                textTransform: "uppercase",
              }}
            >
              {`${profile.role} & ${profile.secondaryRole}`}
            </div>
          </div>
        </div>

        <div
          style={{
            display: "flex",
            flexDirection: "column",
            gap: "18px",
            maxWidth: "920px",
          }}
        >
          <div
            style={{
              color: "#09090b",
              fontSize: "62px",
              lineHeight: 1.06,
              fontWeight: 700,
              letterSpacing: "-2px",
            }}
          >
            {profile.tagline}
          </div>
          <div style={{ color: "#71717a", fontSize: "24px" }}>
            {`Websites · Web apps · Product & interface design · ${profile.location}`}
          </div>
        </div>

        <div
          style={{
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            borderTop: "1px solid #e4e4e7",
            paddingTop: "26px",
          }}
        >
          <div style={{ display: "flex", alignItems: "center", gap: "12px" }}>
            <div
              style={{
                width: "12px",
                height: "12px",
                borderRadius: "999px",
                backgroundColor: "#10b981",
              }}
            />
            <div style={{ color: "#71717a", fontSize: "20px" }}>
              {profile.availability.label}
            </div>
          </div>
          <div style={{ color: "#a1a1aa", fontSize: "20px" }}>
            {profile.siteUrl.replace("https://", "")}
          </div>
        </div>
      </div>
    ),
    { ...size },
  );
}
