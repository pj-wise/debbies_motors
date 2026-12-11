import { ImageResponse } from "next/og";
import { readFile } from "node:fs/promises";
import path from "node:path";

export const ogSize = { width: 1200, height: 630 };

const fontDir = path.join(process.cwd(), "node_modules", "@fontsource");

/** Branded 1200×630 social card: engine-bay photo under a charcoal scrim, serif title. */
export async function renderOgImage({ eyebrow, title }: { eyebrow: string; title: string }) {
  const [bg, display, displayItalic, sans] = await Promise.all([
    readFile(path.join(process.cwd(), "public", "images", "og-base.jpg")),
    readFile(
      path.join(fontDir, "cormorant-garamond/files/cormorant-garamond-latin-500-normal.woff"),
    ),
    readFile(
      path.join(fontDir, "cormorant-garamond/files/cormorant-garamond-latin-500-italic.woff"),
    ),
    readFile(path.join(fontDir, "manrope/files/manrope-latin-600-normal.woff")),
  ]);
  const bgSrc = `data:image/jpeg;base64,${bg.toString("base64")}`;

  return new ImageResponse(
    <div
      style={{
        width: "100%",
        height: "100%",
        display: "flex",
        position: "relative",
        backgroundColor: "#211e1b",
        color: "#f4efe6",
      }}
    >
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img
        src={bgSrc}
        width={1200}
        height={630}
        alt=""
        style={{ position: "absolute", top: 0, left: 0, width: 1200, height: 630 }}
      />
      <div
        style={{
          position: "absolute",
          top: 0,
          left: 0,
          width: 1200,
          height: 630,
          display: "flex",
          backgroundImage:
            "linear-gradient(90deg, rgba(33,30,27,0.97) 0%, rgba(33,30,27,0.85) 55%, rgba(33,30,27,0.35) 100%)",
        }}
      />
      <div
        style={{
          position: "relative",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          padding: "64px 72px",
          width: "100%",
        }}
      >
        <div style={{ display: "flex", flexDirection: "column" }}>
          <div style={{ fontFamily: "Cormorant", fontStyle: "italic", fontSize: 44 }}>
            Debbie Motors
          </div>
          <div
            style={{
              fontFamily: "Manrope",
              fontSize: 13,
              letterSpacing: 5,
              color: "#c8a970",
              textTransform: "uppercase",
              marginTop: 4,
            }}
          >
            Automobile Services
          </div>
        </div>
        <div style={{ display: "flex", flexDirection: "column", maxWidth: 820 }}>
          <div
            style={{
              fontFamily: "Manrope",
              fontSize: 18,
              letterSpacing: 4,
              color: "#c8a970",
              textTransform: "uppercase",
            }}
          >
            {eyebrow}
          </div>
          <div style={{ fontFamily: "Cormorant", fontSize: 76, lineHeight: 1.02, marginTop: 18 }}>
            {title}
          </div>
        </div>
        <div
          style={{
            display: "flex",
            alignItems: "center",
            fontFamily: "Manrope",
            fontSize: 16,
            letterSpacing: 3,
            color: "#bdb5a8",
            textTransform: "uppercase",
          }}
        >
          <div style={{ width: 40, height: 3, backgroundColor: "#b3141c", marginRight: 18 }} />
          Est. 2016 · Beverly Hills, California
        </div>
      </div>
    </div>,
    {
      ...ogSize,
      fonts: [
        { name: "Cormorant", data: display, style: "normal", weight: 500 },
        { name: "Cormorant", data: displayItalic, style: "italic", weight: 500 },
        { name: "Manrope", data: sans, style: "normal", weight: 600 },
      ],
    },
  );
}
