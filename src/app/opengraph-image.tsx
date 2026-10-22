import { ImageResponse } from "next/og";
import { OgCard } from "@/lib/brand/marks";

export const alt = "Hali";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default function OpengraphImage() {
  return new ImageResponse(<OgCard />, size);
}
