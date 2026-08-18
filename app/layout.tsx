import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "ORG 6952 客户健康指标汇总",
  description: "瀚什博壹(hans) 2026年1—7月客户健康指标与运营建议",
  other: { "codex-preview": "development" },
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return <html lang="zh-CN"><body>{children}</body></html>;
}
