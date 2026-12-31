import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  experimental: {
    agentUpgrade: "security",
  },
  async redirects() {
    return [
      { source: "/legal/privacy", destination: "/privacy-policy", permanent: true },
      { source: "/legal/cookies", destination: "/cookie-policy", permanent: true },
      { source: "/legal/terms", destination: "/terms", permanent: true },
    ];
  },
};

export default nextConfig;
