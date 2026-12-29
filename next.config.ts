import type { NextConfig } from "next";

const appOrigin = new URL(process.env.NEXT_PUBLIC_APP_ORIGIN ?? "https://app.docshunt.ai").origin;

const nextConfig: NextConfig = {
  outputFileTracingRoot: process.cwd(),
  output: "standalone",
  // 통합공고 PDF는 글꼴과 pdfkit의 자료 파일을 실행 중에 읽는다.
  serverExternalPackages: ["pdfkit"],
  outputFileTracingIncludes: {
    "/api/notice-2027": [
      "./src/server/fonts/*.ttf",
      "./src/server/pdf-intro/*.jpg",
      "./public/docshunt-assets/docshunt-logo.svg",
      "./public/docshunt-assets/k-startup-logo.png",
      "./public/docshunt-assets/bizinfo-logo.png",
      "./node_modules/pdfkit/js/**/*",
    ],
  },
  async redirects() {
    return [
      { source: "/reset_pw", destination: `${appOrigin}/reset_pw`, permanent: true },
      { source: "/blog_editor_admin_", destination: `${appOrigin}/blog_editor_admin_`, permanent: true },
      {
        source: "/_deprecated_privacy_policy_en_",
        destination: `${appOrigin}/_deprecated_privacy_policy_en_`,
        permanent: true,
      },
      {
        source: "/_deprecated_terms_en_",
        destination: `${appOrigin}/_deprecated_terms_en_`,
        permanent: true,
      },
      { source: "/index_seo", destination: "/", permanent: true },
      { source: "/________", destination: "/refund-event", permanent: true },
      { source: "/2026_master_plan", destination: "/refund-event", permanent: true },
      { source: "/_deprecated_2026_master_plan", destination: "/refund-event", permanent: true },
      { source: "/_deprecated_index_2026_04_", destination: "/", permanent: true },
      { source: "/_deprecated_index_old", destination: "/", permanent: true },
      { source: "/_deprecated_pricing", destination: "/pricing", permanent: true },
      { source: "/main", destination: "/", permanent: true },
      { source: "/blog_detail", destination: "/blog_list", permanent: true },
      { source: "/Home", destination: "/", permanent: true },
      { source: "/how_credits_work", destination: "/pricing", permanent: true },
      {
        source: "/blog_detail/startup-incubator-move-in-december-2026",
        destination: "/blog_detail/startup-incubator-move-in-cost-guide",
        permanent: true,
      },
      {
        source: "/blog_detail/kdb-nextone-14th-application-2027",
        destination: "/blog_detail/startup-ir-deck-structure",
        permanent: true,
      },
    ];
  },
};

export default nextConfig;
