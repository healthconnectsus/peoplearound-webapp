import { ImageResponse } from "next/og";
import { readSpark } from "@/lib/spark";

/** The card a spark unfurls into when it is sent to someone: their idea, not our slogan. */
export const alt = "An idea for your neighborhood";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default async function SparkCard({ params }: { params: Promise<{ token: string }> }) {
  const kit = (await readSpark((await params).token))?.kit;
  if (!kit) return new Response("Not found", { status: 404 });
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%", height: "100%", display: "flex", flexDirection: "column",
          justifyContent: "space-between", padding: "72px 96px", color: "#ffffff",
          background: "linear-gradient(120deg, #2e4359 0%, #4e7b87 62%, #7e9c66 100%)",
          fontFamily: "sans-serif",
        }}
      >
        <div style={{ display: "flex", flexDirection: "column" }}>
          <div style={{ fontSize: 28, opacity: 0.8 }}>What if, on your street…</div>
          <div style={{ marginTop: 22, fontSize: kit.title.length > 44 ? 66 : 84, fontWeight: 800, letterSpacing: "-0.03em", lineHeight: 1.05 }}>
            {kit.title}
          </div>
        </div>
        <div style={{ display: "flex", flexDirection: "column" }}>
          <div style={{ fontSize: 34, lineHeight: 1.3 }}>{kit.flyer.subline}</div>
          <div style={{ marginTop: 26, fontSize: 24, opacity: 0.75 }}>Peoplearound</div>
        </div>
      </div>
    ),
    size,
  );
}
