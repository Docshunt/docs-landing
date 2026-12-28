import { GuideAppLink } from "@/components/site/molecules/guide/guide-app-link";
import { APP_URL } from "@/seo/metadata";

import styles from "./hwpx-app-cta.module.css";

type HwpxAppCtaProps = {
  text: string;
  label: string;
  note?: string;
  /** 두 버튼을 나눠 보는 utm_content 값 */
  content: string;
  /** 글 끝 버튼은 블로그 버튼과 같은 연한 상자에 담는다. 본문 중간 버튼은 상자 없이 둔다. */
  boxed?: boolean;
};

/** 한글 파일 변환 안내에서 앱의 공고 목록(양식 찾기·양식 올리기)으로 보내는 버튼 */
export function HwpxAppCta({ text, label, note, content, boxed = false }: HwpxAppCtaProps) {
  return (
    <div className={boxed ? styles.boxed : styles.inline}>
      <p>{text}</p>
      <GuideAppLink appUrl={`${APP_URL}/f/template`} campaign="how_to_convert_hwpx" content={content} className={styles.button}>
        {label}
      </GuideAppLink>
      {note ? <p className={styles.note}>{note}</p> : null}
    </div>
  );
}
