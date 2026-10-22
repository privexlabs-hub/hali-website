import { ImageResponse } from "next/og";
import { FullBleedIcon, MaskableIcon } from "@/lib/brand/marks";

// PWA icons referenced from the web manifest (design system assets/icons/icon-*.png).
const ICONS = {
  "icon-192.png": { size: 192, maskable: false },
  "icon-512.png": { size: 512, maskable: false },
  "icon-maskable-512.png": { size: 512, maskable: true },
} as const;

export function generateStaticParams() {
  return Object.keys(ICONS).map((name) => ({ name }));
}

export async function GET(_req: Request, { params }: { params: Promise<{ name: string }> }) {
  const icon = ICONS[(await params).name as keyof typeof ICONS];
  if (!icon) return new Response("Not found", { status: 404 });
  const { size, maskable } = icon;
  return new ImageResponse(maskable ? <MaskableIcon size={size} /> : <FullBleedIcon size={size} />, {
    width: size,
    height: size,
  });
}
