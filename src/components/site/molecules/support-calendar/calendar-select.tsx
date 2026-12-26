import styles from "./support-calendar-parts.module.css";

/** 휴대폰 기본 고르기 창을 쓰는 거르기 칸 */
export function CalendarSelect({
  label,
  value,
  options,
  onChange,
}: {
  label: string;
  value: string;
  options: readonly { value: string; label: string }[];
  onChange: (value: string) => void;
}) {
  const current = options.find((option) => option.value === value)?.label;
  return (
    <label className={styles.select} data-on={Boolean(value)}>
      <span aria-hidden="true">{current ?? label}</span>
      <select aria-label={label} value={value} onChange={(event) => onChange(event.target.value)}>
        <option value="">{label} 전체</option>
        {options.map((option) => (
          <option key={option.value} value={option.value}>
            {option.label}
          </option>
        ))}
      </select>
    </label>
  );
}
