/** @type {import('next').NextConfig} */
const nextConfig = {
  experimental: {
    // 서버 액션으로 전송되는 폼 데이터 최대 크기
    serverActions: { bodySizeLimit: "2mb" },
  },
  // 이미지 최적화(/_next/image)를 끈다: 쓰는 이미지는 작은 엠블럼 하나뿐이고,
  // Next 14 의 이미지 최적화 API 에 보고된 원격 코드 실행 취약점(AVIF/SVG) 경로를 없앤다.
  images: { unoptimized: true },
};

export default nextConfig;
