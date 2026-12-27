import { useState, type FormEvent } from "react";

import { FIELDS, REGIONS, STAGES, type Conditions, type FieldId, type StageId } from "@/data/startup-programs-2027/match";

import styles from "./startup-programs-2027.module.css";

type Draft = { region: string; district: string; stage: StageId | ""; age: string; field: FieldId | ""; restart: boolean };

const EMPTY: Draft = { region: "", district: "", stage: "", age: "", field: "", restart: false };

type ConditionFormProps = {
  districts: Readonly<Record<string, readonly string[]>>;
  failed: boolean;
  initial: Conditions | null;
  pending: boolean;
  onSubmit: (conditions: Conditions) => void;
};

export function ConditionForm({ districts, failed, initial, pending, onSubmit }: ConditionFormProps) {
  const [draft, setDraft] = useState<Draft>(() => (initial ? { ...initial, age: String(initial.age) } : EMPTY));
  const [submitted, setSubmitted] = useState(false);
  const update = (patch: Partial<Draft>) => setDraft((current) => ({ ...current, ...patch }));

  const age = Number(draft.age);
  const errors = {
    region: draft.region ? "" : "지역을 골라 주세요",
    stage: draft.stage ? "" : "창업 시기를 골라 주세요",
    age: Number.isInteger(age) && age >= 15 && age <= 99 ? "" : "만 나이를 숫자로 적어 주세요",
    field: draft.field ? "" : "분야를 하나 골라 주세요",
  };
  const shown = submitted ? errors : { region: "", stage: "", age: "", field: "" };
  const districtOptions = districts[draft.region] ?? [];

  const submit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setSubmitted(true);
    const { stage, field } = draft;
    const invalid = (["region", "stage", "age", "field"] as const).find((key) => errors[key]);
    if (invalid || !stage || !field) {
      event.currentTarget.querySelector<HTMLElement>(`[data-field="${invalid}"]`)?.focus();
      return;
    }
    onSubmit({ region: draft.region, district: draft.district, stage, age, field, restart: draft.restart });
  };

  const error = (key: keyof typeof shown) =>
    shown[key] ? (
      <p className={styles.error} id={`programs-${key}-error`}>
        {shown[key]}
      </p>
    ) : null;

  return (
    <form className={styles.form} noValidate onSubmit={submit}>
      <div className={styles.formGrid}>
        <div className={styles.formItem}>
          <label htmlFor="programs-region">어디에서 사업하나요?</label>
          <div className={styles.selects}>
            <select
              id="programs-region"
              data-field="region"
              value={draft.region}
              aria-invalid={Boolean(shown.region)}
              aria-describedby={shown.region ? "programs-region-error" : undefined}
              onChange={(event) => update({ region: event.target.value, district: "" })}
            >
              <option value="" disabled>
                지역
              </option>
              {REGIONS.map((region) => (
                <option key={region}>{region}</option>
              ))}
            </select>
            {districtOptions.length > 0 && (
              <select aria-label="시·군·구" value={draft.district} onChange={(event) => update({ district: event.target.value })}>
                <option value="">시·군·구 (선택)</option>
                {districtOptions.map((district) => (
                  <option key={district}>{district}</option>
                ))}
                <option value="그 외">그 외</option>
              </select>
            )}
          </div>
          {error("region")}
        </div>

        <div className={styles.formItem}>
          <label htmlFor="programs-stage">창업한 지 얼마나 됐나요?</label>
          <select
            id="programs-stage"
            data-field="stage"
            value={draft.stage}
            aria-invalid={Boolean(shown.stage)}
            aria-describedby={shown.stage ? "programs-stage-error" : undefined}
            onChange={(event) => update({ stage: event.target.value as StageId })}
          >
            <option value="" disabled>
              창업 시기
            </option>
            {STAGES.map(({ id, label }) => (
              <option key={id} value={id}>
                {label}
              </option>
            ))}
          </select>
          {error("stage")}
        </div>

        <div className={styles.formItem}>
          <label htmlFor="programs-age">대표자는 만 몇 세인가요?</label>
          <input
            id="programs-age"
            data-field="age"
            type="text"
            inputMode="numeric"
            maxLength={2}
            autoComplete="off"
            placeholder="예: 35"
            value={draft.age}
            aria-invalid={Boolean(shown.age)}
            aria-describedby={shown.age ? "programs-age-error" : undefined}
            onChange={(event) => update({ age: event.target.value.replace(/\D/g, "") })}
          />
          {error("age")}
        </div>

        <label className={styles.restart}>
          <input type="checkbox" checked={draft.restart} onChange={(event) => update({ restart: event.target.checked })} />
          폐업한 뒤 다시 창업했거나 준비 중이에요
        </label>
      </div>

      <fieldset className={styles.formItem} aria-describedby={shown.field ? "programs-field-error" : undefined}>
        <legend>어떤 분야인가요?</legend>
        <div className={styles.chips}>
          {FIELDS.map(({ id, label }, index) => (
            <label key={id}>
              <input
                type="radio"
                name="programs-field"
                value={id}
                checked={draft.field === id}
                {...(index === 0 && { "data-field": "field" })}
                onChange={() => update({ field: id })}
              />
              <span>{label}</span>
            </label>
          ))}
        </div>
        {error("field")}
      </fieldset>

      <button className={styles.primary} type="submit" disabled={pending}>
        {pending ? "사업을 고르고 있어요" : "내게 맞는 사업 보기"}
      </button>
      {failed && (
        <p className={styles.error} role="alert">
          사업 목록을 불러오지 못했어요. 잠시 뒤 다시 눌러 주세요.
        </p>
      )}
    </form>
  );
}
