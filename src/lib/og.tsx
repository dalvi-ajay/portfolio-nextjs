import { ImageResponse } from "next/og";
import { profile } from "@/data/portfolio";
import { siteUrl } from "@/lib/site";

export const ogSize = { width: 1200, height: 630 };
export const ogContentType = "image/png";

const host = new URL(siteUrl).host;

type OgCardProps = {
  eyebrow: string;
  title: string;
  accent?: string;
  footerLeft: string;
};

/**
 * Shared 1200×630 social card, rendered with next/og at build time.
 * Used by app/opengraph-image.tsx and app/resume/opengraph-image.tsx.
 */
export function renderOgCard({ eyebrow, title, accent, footerLeft }: OgCardProps) {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          padding: "62px 72px",
          backgroundColor: "#07080a",
          color: "#f5f5f0",
          position: "relative",
          overflow: "hidden",
        }}
      >
        {/* Ambient glows */}
        <div
          style={{
            position: "absolute",
            top: -200,
            right: -140,
            width: 640,
            height: 640,
            borderRadius: 9999,
            backgroundImage:
              "radial-gradient(circle, rgba(200,245,106,0.22) 0%, rgba(200,245,106,0) 70%)",
          }}
        />
        <div
          style={{
            position: "absolute",
            bottom: -260,
            left: -160,
            width: 620,
            height: 620,
            borderRadius: 9999,
            backgroundImage:
              "radial-gradient(circle, rgba(110,231,183,0.14) 0%, rgba(110,231,183,0) 70%)",
          }}
        />

        {/* Top row: brand + availability */}
        <div
          style={{
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            width: "100%",
          }}
        >
          <div style={{ display: "flex", alignItems: "center" }}>
            <div
              style={{
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                width: 54,
                height: 54,
                borderRadius: 14,
                backgroundColor: "#c8f56a",
                color: "#0a0a0a",
                fontSize: 22,
              }}
            >
              {profile.initials}
            </div>
            <div style={{ marginLeft: 18, fontSize: 28, color: "#f5f5f0" }}>
              {profile.name}
            </div>
          </div>

          <div
            style={{
              display: "flex",
              alignItems: "center",
              borderRadius: 999,
              border: "1px solid rgba(255,255,255,0.16)",
              backgroundColor: "rgba(255,255,255,0.045)",
              padding: "12px 24px",
              fontSize: 22,
              color: "#d4d4d4",
            }}
          >
            <div
              style={{
                width: 12,
                height: 12,
                borderRadius: 999,
                backgroundColor: "#c8f56a",
                marginRight: 12,
              }}
            />
            {profile.availability}
          </div>
        </div>

        {/* Middle: eyebrow + headline */}
        <div style={{ display: "flex", flexDirection: "column" }}>
          <div
            style={{
              fontSize: 24,
              color: "#c8f56a",
              letterSpacing: 2,
              marginBottom: 22,
            }}
          >
            {eyebrow.toUpperCase()}
          </div>
          <div
            style={{
              display: "flex",
              flexWrap: "wrap",
              fontSize: 88,
              lineHeight: 1.04,
              letterSpacing: -2.5,
              color: "#f5f5f0",
              maxWidth: 980,
            }}
          >
            <span>{title}</span>
            {accent ? <span style={{ color: "#c8f56a" }}>{accent}</span> : null}
          </div>
        </div>

        {/* Bottom row: details + domain */}
        <div
          style={{
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            width: "100%",
            borderTop: "1px solid rgba(255,255,255,0.1)",
            paddingTop: 28,
          }}
        >
          <div style={{ display: "flex", fontSize: 24, color: "#a3a3a3" }}>
            {footerLeft}
          </div>
          <div style={{ display: "flex", fontSize: 24, color: "#c8f56a" }}>
            {`${host} ↗`}
          </div>
        </div>
      </div>
    ),
    { ...ogSize }
  );
}
