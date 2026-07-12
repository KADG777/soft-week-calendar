import type { Metadata } from "next";
import "./globals.css";


export const metadata: Metadata = {
  title: "柔光周程 · 桌面日程表",
  description: "一个轻盈、半透明、可拖动缩放的周日程小组件。",
  icons: {
    icon: "/favicon.svg",
    shortcut: "/favicon.svg",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="zh-CN">
      <body
        className={`${geistSans.variable} ${geistMono.variable} antialiased`}
      >
        {children}
      </body>
    </html>
  );
}

