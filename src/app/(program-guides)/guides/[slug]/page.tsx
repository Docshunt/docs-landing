export const dynamicParams = false;
/** 상태 상자의 마감 뒤 문구가 배포 없이 검색 로봇에게도 바뀌도록 한 시간이 지난 페이지는 방문이 있을 때 다시 만든다. */
export const revalidate = 3600;

export { generateStaticParams, generateMetadata } from "@/components/site/pages/guides/guide-page";
export { default } from "@/components/site/pages/guides/guide-page";
