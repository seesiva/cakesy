import { ImageResponse } from "next/og";
import { getItem } from "@/data/menu";

export const alt = "Cakesy 100% eggless artisan patisserie product in Coimbatore";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default async function ProductOpenGraphImage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  const product = getItem(id);
  const title = product?.name ?? "Cakesy Eggless Patisserie";

  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "center",
          padding: "90px",
          backgroundColor: "#FBF7F0",
          color: "#241F1B",
          fontFamily: "Georgia, serif",
        }}
      >
        <div style={{ fontSize: 28, letterSpacing: 8, color: "#6B5F52", textTransform: "uppercase" }}>
          100% Eggless · Coimbatore
        </div>
        <div style={{ marginTop: 28, fontSize: 76, lineHeight: 1.1 }}>
          {title}
        </div>
        <div style={{ marginTop: 30, fontSize: 32, color: "#6B5F52" }}>
          Handcrafted by Cakesy · Since 2019
        </div>
      </div>
    ),
    { ...size },
  );
}
