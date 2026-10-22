import type { MetadataRoute } from "next";

// From the design system's assets/icons/site.webmanifest.
export default function manifest(): MetadataRoute.Manifest {
  return {
    name: "Hali",
    short_name: "Hali",
    start_url: "/",
    icons: [
      { src: "/pwa-icon/icon-192.png", sizes: "192x192", type: "image/png" },
      { src: "/pwa-icon/icon-512.png", sizes: "512x512", type: "image/png" },
      { src: "/pwa-icon/icon-maskable-512.png", sizes: "512x512", type: "image/png", purpose: "maskable" },
    ],
    theme_color: "#285B57",
    background_color: "#FBFAF7",
    display: "standalone",
  };
}
