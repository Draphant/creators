import type { Metadata, Viewport } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "크리에이터 시작 가이드 — 나에게 맞는 콘텐츠·플랫폼 찾기",
  description:
    "크리에이터를 꿈꾸는 사람을 위한 3분 자가진단. 나에게 맞는 콘텐츠 주제·포맷·플랫폼·업로드 주기와 성장 로드맵을 한 번에 안내합니다.",
  icons: {
    icon: "data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 100 100'%3E%3Ctext y='.9em' font-size='90'%3E🧭%3C/text%3E%3C/svg%3E",
  },
};

export const viewport: Viewport = {
  themeColor: "#2f5fff",
  width: "device-width",
  initialScale: 1,
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="ko">
      <body>{children}</body>
    </html>
  );
}
