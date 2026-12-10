import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  output: "export",
  images: {
    unoptimized: true, // 画像の最適化を無効化する,Cloudflare Workersでの画像最適化の問題を回避するため
  },
  experimental: {
    // next dev / next build 中のアップグレード催促（AIエージェント実行時は初回停止）と、
    // AGENTS.md への催促ブロックの追記を無効化する。更新は Dependabot の月次PRで行う（README 参照）
    agentUpgrade: false,
  },
};

export default nextConfig;
