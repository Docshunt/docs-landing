import { useEffect, useRef, useState, type ReactNode } from "react";

import { districtsIn } from "@/data/startup-programs-2027/listing/districts";
import { FIELDS, REGIONS, STAGES, SUPPORT_TYPES, type Conditions, type FieldId } from "@/data/startup-programs-2027/match";

import { FilterPop, isOutsideFilters } from "../weekly-notices/filter-pop";
import weekly from "../weekly-notices/weekly-notices-section.module.css";
import styles from "./support-match.module.css";

export type FilterKey = "region" | "stage" | "age" | "fields" | "types";

const severalLabel = (labels: readonly string[]) => (labels.length > 1 ? `${labels[0]} 외 ${labels.length - 1}개` : (labels[0] ?? ""));

type OptionProps = { children: ReactNode; pressed: boolean; onClick: () => void };

function Option({ children, pressed, onClick }: OptionProps) {
  return (
    <button type="button" className={weekly.optBtn} aria-pressed={pressed} onClick={onClick}>
      {children}
    </button>
  );
}

type MatchFiltersProps = {
  /** 고른 목록과 기관처럼 조건 단추 뒤에 붙는 것 */
  chips: ReactNode;
  conditions: Conditions;
  canReset: boolean;
  /** 초기화 옆의 PDF 단추 */
  action: ReactNode;
  open: FilterKey | null;
  resultLabel: string;
  onChange: (patch: Partial<Conditions>) => void;
  onReset: () => void;
  setOpen: (key: FilterKey | null) => void;
};

export function MatchFilters({ action, canReset, chips, conditions, open, resultLabel, onChange, onReset, setOpen }: MatchFiltersProps) {
  const bar = useRef<HTMLDivElement>(null);
  const [ageText, setAgeText] = useState(conditions.age === null ? "" : String(conditions.age));
  const { region, district, stage, age, fields, restart, types } = conditions;
  const districts = districtsIn(region);

  useEffect(() => {
    if (!open) return;
    const onPointerDown = (event: MouseEvent) => {
      if (isOutsideFilters(event.target, bar.current)) setOpen(null);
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
  const toggleField = (id: FieldId) => onChange({ fields: fields.includes(id) ? fields.filter((item) => item !== id) : [...fields, id] });
  const toggleType = (type: string) => onChange({ types: types.includes(type) ? types.filter((item) => item !== type) : [...types, type] });

  const stageLabel = [STAGES.find(({ id }) => id === stage)?.label, restart && "재창업"].filter(Boolean).join(" · ");
  const filters: ReadonlyArray<{ key: FilterKey; name: string; title?: string; value: string; content: ReactNode }> = [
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
          {districts.length > 0 && (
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
      name: "나이",
      title: "대표자 나이",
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
          onKeyDown={(event) => {
            if (event.key !== "Enter") return;
            // 창이 닫히며 초점이 조건 단추로 돌아가므로, 같은 엔터가 단추를 다시 누르지 않게 한다.
            event.preventDefault();
            setOpen(null);
          }}
        />
      ),
    },
    {
      key: "fields",
      name: "사업분야",
      value: severalLabel(FIELDS.filter(({ id }) => fields.includes(id)).map(({ label }) => label)),
      content: (
        <div className={weekly.opts}>
          <Option pressed={fields.length === 0} onClick={() => onChange({ fields: [] })}>
            전체
          </Option>
          {FIELDS.map(({ id, label }) => (
            <Option key={id} pressed={fields.includes(id)} onClick={() => toggleField(id)}>
              {label}
            </Option>
          ))}
        </div>
      ),
    },
    {
      key: "types",
      name: "지원 종류",
      value: severalLabel(SUPPORT_TYPES.filter((type) => types.includes(type))),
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
    <div ref={bar} className={`${weekly.bar} ${styles.filters}`} role="group" aria-label="조건">
      {filters.map(({ key, name, title = name, value, content }) => (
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
            <FilterPop label={title} title={title} okLabel={resultLabel} onClose={() => setOpen(null)}>
              {content}
            </FilterPop>
          )}
        </div>
      ))}
      {chips}
      {canReset && (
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
      {action}
    </div>
  );
}
