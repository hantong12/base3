import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "跨境电商客服表现月报",
  description: "2026年1—7月机器人与人工客服表现对比分析",
  other: { "codex-preview": "development" },
  icons: { icon: "/favicon.svg", shortcut: "/favicon.svg" },
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return <html lang="zh-CN"><body>{children}</body></html>;
}
