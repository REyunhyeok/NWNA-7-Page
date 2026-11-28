import type { Metadata, Viewport } from "next";
import { SITE, siteUrl } from "@/lib/site";
import "pretendard/dist/web/variable/pretendardvariable-dynamic-subset.css";
import "./globals.css";
import { Noto_Serif_KR } from "next/font/google";
import Providers from "@/components/Providers";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import ThemeScript from "@/components/layout/ThemeScript";

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl()),
  title: { default: SITE.title, template: `%s · ${SITE.name}` },
  description: SITE.description,
  applicationName: SITE.name,
  // 카카오톡·슬랙·디스코드·페이스북 등 링크 공유 미리보기
  openGraph: {
    type: "website",
    locale: "ko_KR",
    siteName: SITE.name,
    title: SITE.title,
    description: SITE.description,
    url: "/",
    images: [{ url: "/og.png", width: 1200, height: 630, alt: SITE.title }],
  },
  // taste-skill: 페이지 종류 선언 (회원제 웹 앱)
  other: { "page-type": "software", "site-kind": "software" },
  twitter: {
    card: "summary_large_image",
    title: SITE.title,
    description: SITE.description,
    images: ["/og.png"],
  },
};

// 제목용 명조 (붓글씨 로고와 어울리는 무게감). 본문은 Pretendard
const serif = Noto_Serif_KR({ weight: ["500", "600"], subsets: ["latin"], display: "swap", preload: false, variable: "--font-serif" });

export const viewport: Viewport = {
  themeColor: [
    { media: "(prefers-color-scheme: light)", color: "#FFFFFF" },
    { media: "(prefers-color-scheme: dark)", color: "#0E0E0D" },
  ],
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="ko" data-type="software" suppressHydrationWarning className={serif.variable}>
      <head>
        <ThemeScript />
        {/* 첫 화면 등장(motion.md): 스크립트가 켜진 방문에만 html.m-enter */}
        <script dangerouslySetInnerHTML={{ __html: "document.documentElement.classList.add('m-enter')" }} />
      </head>
      <body className="flex min-h-screen flex-col">
        <Providers>
          <Navbar />
          <main id="main" className="flex-1">{children}</main>
          <Footer />
        </Providers>
      </body>
    </html>
  );
}
