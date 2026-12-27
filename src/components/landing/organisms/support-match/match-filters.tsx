import { useEffect, useRef, useState, type ReactNode } from "react";

import { FIELDS, REGIONS, STAGES, SUPPORT_TYPES, type Conditions } from "@/data/startup-programs-2027/match";

import weekly from "../weekly-notices/weekly-notices-section.module.css";
import styles from "./support-match.module.css";

export type FilterKey = "region" | "stage" | "age" | "field" | "types";

type OptionProps = { children: ReactNode; pressed: boolean; onClick: () => void };

function Option({ children, pressed, onClick }: OptionProps) {
  return (
    <button type="button" className={weekly.optBtn} aria-pressed={pressed} onClick={onClick}>
      {children}
    </button>
  );
}

type MatchFiltersProps = {
  /** 넓은 화면에서 조건 줄 오른쪽 끝에 두는 버튼 */
  action: ReactNode;
  conditions: Conditions;
  districts: readonly string[];
  hasConditions: boolean;
  open: FilterKey | null;
  resultLabel: string;
  onChange: (patch: Partial<Conditions>) => void;
  onReset: () => void;
  setOpen: (key: FilterKey | null) => void;
};

export function MatchFilters({
  action,
  conditions,
  districts,
  hasConditions,
  open,
  resultLabel,
  onChange,
  onReset,
  setOpen,
}: MatchFiltersProps) {
  const bar = useRef<HTMLDivElement>(null);
  const [ageText, setAgeText] = useState(conditions.age === null ? "" : String(conditions.age));
  const { region, district, stage, age, field, restart, types } = conditions;

  useEffect(() => {
    if (!open) return;
    const onPointerDown = (event: MouseEvent) => {
      if (event.target instanceof Node && bar.current?.contains(event.target)) return;
      setOpen(null);
    };
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key !== "Escape") return;
      setOpen(null);
      bar.current?.querySelector<HTMLElement>('[aria-expanded="true"]')?.focus();
    };
    document.addEventListener("mousedown", onPointerDown);
    document.addEventListener("keydown", onKeyDown);
    return () => {
      document.removeEventListener("mousedown", onPointerDown);
      document.removeEventListener("keydown", onKeyDown);
    };
  }, [open, setOpen]);

  const changeAge = (value: string) => {
    const text = value.replace(/\D/g, "");
    setAgeText(text);
    onChange({ age: text.length === 2 ? Number(text) : null });
  };
  const toggleType = (type: string) => onChange({ types: types.includes(type) ? types.filter((item) => item !== type) : [...types, type] });

  const stageLabel = [STAGES.find(({ id }) => id === stage)?.label, restart && "재창업"].filter(Boolean).join(" · ");
  const filters: ReadonlyArray<{ key: FilterKey; name: string; value: string; content: ReactNode }> = [
    {
      key: "region",
      name: "지역",
      value: district || region,
      content: (
        <>
          <div className={weekly.opts}>
            <Option pressed={!region} onClick={() => onChange({ region: "", district: "" })}>
              전체
            </Option>
            {REGIONS.map((name) => (
              <Option key={name} pressed={region === name} onClick={() => onChange({ region: name, district: "" })}>
                {name}
              </Option>
            ))}
          </div>
          {region && districts.length > 0 && (
            <select
              className={styles.control}
              aria-label="시·군·구"
              value={district}
              onChange={(event) => onChange({ district: event.target.value })}
            >
              <option value="">시·군·구 전체</option>
              {districts.map((name) => (
                <option key={name}>{name}</option>
              ))}
            </select>
          )}
        </>
      ),
    },
    {
      key: "stage",
      name: "업력",
      value: stageLabel,
      content: (
        <>
          <div className={weekly.opts}>
            <Option pressed={!stage} onClick={() => onChange({ stage: "", restart: false })}>
              전체
            </Option>
            {STAGES.map(({ id, label }) => (
              <Option key={id} pressed={stage === id} onClick={() => onChange({ stage: id })}>
                {label}
              </Option>
            ))}
          </div>
          {stage && (
            <label className={styles.restart}>
              <input type="checkbox" checked={restart} onChange={(event) => onChange({ restart: event.target.checked })} />
              재창업
            </label>
          )}
        </>
      ),
    },
    {
      key: "age",
      name: "대표자 나이",
      value: age === null ? "" : `만 ${age}세`,
      content: (
        <input
          className={styles.control}
          aria-label="대표자 만 나이"
          type="text"
          inputMode="numeric"
          maxLength={2}
          autoComplete="off"
          placeholder="만 나이"
          value={ageText}
          onChange={(event) => changeAge(event.target.value)}
          onKeyDown={(event) => event.key === "Enter" && setOpen(null)}
        />
      ),
    },
    {
      key: "field",
      name: "사업분야",
      value: FIELDS.find(({ id }) => id === field)?.label ?? "",
      content: (
        <div className={weekly.opts}>
          <Option pressed={!field} onClick={() => onChange({ field: "" })}>
            전체
          </Option>
          {FIELDS.map(({ id, label }) => (
            <Option key={id} pressed={field === id} onClick={() => onChange({ field: id })}>
              {label}
            </Option>
          ))}
        </div>
      ),
    },
    {
      key: "types",
      name: "지원 종류",
      value: types.length > 1 ? `${types[0]} 외 ${types.length - 1}` : (types[0] ?? ""),
      content: (
        <div className={weekly.opts}>
          <Option pressed={types.length === 0} onClick={() => onChange({ types: [] })}>
            전체
          </Option>
          {SUPPORT_TYPES.map((type) => (
            <Option key={type} pressed={types.includes(type)} onClick={() => toggleType(type)}>
              {type}
            </Option>
          ))}
        </div>
      ),
    },
  ];

  return (
    <div ref={bar} className={`${weekly.bar} ${styles.filters} ${open ? weekly.barOpen : ""}`} role="group" aria-label="조건">
      {open && <div className={weekly.backdrop} aria-hidden="true" onClick={() => setOpen(null)} />}
      {filters.map(({ key, name, value, content }) => (
        <div key={key} className={`${weekly.filterGroup} ${value ? weekly.filterOn : ""}`}>
          <button
            type="button"
            className={weekly.filterBtn}
            aria-label={value ? `${name} ${value}` : name}
            aria-expanded={open === key}
            onClick={() => setOpen(open === key ? null : key)}
          >
            <span>{value || name}</span>
          </button>
          {open === key && (
            <div className={weekly.pop} role="dialog" aria-label={name}>
              <div className={weekly.popTitle}>{name}</div>
              {content}
              <button type="button" className={weekly.okBtn} onClick={() => setOpen(null)}>
                {resultLabel}
              </button>
            </div>
          )}
        </div>
      ))}
      {hasConditions && (
        <button
          type="button"
          className={weekly.resetBtn}
          onClick={() => {
            setOpen(null);
            setAgeText("");
            onReset();
          }}
        >
          초기화
        </button>
      )}
      <div className={styles.inBar}>{action}</div>
    </div>
  );
}
