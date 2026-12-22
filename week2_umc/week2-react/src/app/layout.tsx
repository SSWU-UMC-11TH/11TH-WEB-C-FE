import type { Metadata } from "next";
import type { ReactNode } from "react";
import "./globals.css";
import { Providers } from "./providers";
import { Header } from "../components/layout/header";

export const metadata: Metadata = {
  title: "UMCine",
  description: "영화 탐색, 즐겨찾기, 평점을 한 곳에서 관리하는 UMCine",
};

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="ko">
      <body>
        <Providers>
          <Header />
          {children}
        </Providers>
      </body>
    </html>
  );
}