import { useState } from "react";
import { useNavigate } from "react-router";
import type { EvaluationGrade, Character } from "../../../types/archive";
import {
  addStoredCharacter,
  makeCharacterId,
  splitCommaValues,
} from "../../../lib/gmCharacterStorage";

const grades: EvaluationGrade[] = ["순", "통", "약", "조", "불"];

type CharacterFormState = {
  name: string;
  organization: string;
  rank: string;
  contractorSpirit: string;
  abilities: string;
  divineParents: string;
  combat: EvaluationGrade;
  fieldwork: EvaluationGrade;
  spiritInteraction: EvaluationGrade;
  ability: EvaluationGrade;
  summary: string;
  description: string;
};

const initialForm: CharacterFormState = {
  name: "",
  organization: "",
  rank: "",
  contractorSpirit: "",
  abilities: "",
  divineParents: "",
  combat: "약",
  fieldwork: "약",
  spiritInteraction: "약",
  ability: "약",
  summary: "",
  description: "",
};

export function GMCharacterNew() {
  const navigate = useNavigate();
  const [form, setForm] = useState<CharacterFormState>(initialForm);

  const update = (key: keyof CharacterFormState, value: string) => {
    setForm((prev) => ({ ...prev, [key]: value as CharacterFormState[keyof CharacterFormState] }));
  };

  const submit = (e: React.FormEvent) => {
    e.preventDefault();

    if (!form.name.trim()) {
      alert("이름은 필수입니다.");
      return;
    }

    const character: Character = {
      id: makeCharacterId(form.name),
      name: form.name.trim(),
      organization: form.organization.trim(),
      rank: form.rank.trim(),
      contractorSpirit: form.contractorSpirit.trim(),
      abilities: splitCommaValues(form.abilities),
      divineParents: splitCommaValues(form.divineParents),
      evaluation: {
        combat: form.combat,
        fieldwork: form.fieldwork,
        spiritInteraction: form.spiritInteraction,
        ability: form.ability,
      },
      summary: form.summary.trim(),
      description: form.description.trim(),
      updatedAt: new Date().toISOString(),
    };

    addStoredCharacter(character);
    navigate("/gm/characters");
  };

  return (
    <CharacterFormLayout
      title="새 인물 추가"
      description="GM이 귀전경찰 인물 데이터를 직접 등록합니다."
      onBack={() => navigate("/gm/characters")}
    >
      <CharacterForm
        form={form}
        update={update}
        submit={submit}
        grades={grades}
        submitLabel="저장"
      />
    </CharacterFormLayout>
  );
}

function CharacterFormLayout({
  title,
  description,
  onBack,
  children,
}: {
  title: string;
  description: string;
  onBack: () => void;
  children: React.ReactNode;
}) {
  return (
    <div className="min-h-screen bg-slate-100 px-4 py-6 sm:px-6 lg:px-8">
      <div className="mx-auto max-w-4xl">
        <main className="rounded-[2rem] border border-white/70 bg-white/85 p-6 shadow-[0_20px_60px_rgba(15,23,42,0.10)] sm:p-8">
          <header className="mb-8">
            <button
              type="button"
              onClick={onBack}
              className="mb-4 inline-flex rounded-xl bg-slate-100 px-4 py-2 text-sm text-slate-700 transition hover:bg-slate-200"
            >
              인물 관리로
            </button>

            <h1 className="text-3xl font-semibold text-slate-900">{title}</h1>
            <p className="mt-2 text-slate-600">{description}</p>
          </header>

          {children}
        </main>
      </div>
    </div>
  );
}

export function CharacterForm({
  form,
  update,
  submit,
  grades,
  submitLabel,
}: {
  form: CharacterFormState;
  update: (key: keyof CharacterFormState, value: string) => void;
  submit: (e: React.FormEvent) => void;
  grades: readonly EvaluationGrade[];
  submitLabel: string;
}) {
  return (
    <form onSubmit={submit} className="space-y-6">
      <Field label="이름 *">
        <input
          value={form.name}
          onChange={(e) => update("name", e.target.value)}
          className={inputClassName}
        />
      </Field>

      <Field label="소속">
        <input
          value={form.organization}
          onChange={(e) => update("organization", e.target.value)}
          className={inputClassName}
        />
      </Field>

      <Field label="직급">
        <input
          value={form.rank}
          onChange={(e) => update("rank", e.target.value)}
          className={inputClassName}
        />
      </Field>

      <Field label="계약령">
        <input
          value={form.contractorSpirit}
          onChange={(e) => update("contractorSpirit", e.target.value)}
          className={inputClassName}
        />
      </Field>

      <Field label="능력 (쉼표 구분)">
        <input
          value={form.abilities}
          onChange={(e) => update("abilities", e.target.value)}
          className={inputClassName}
        />
      </Field>

      <Field label="신부모 (쉼표 구분)">
        <input
          value={form.divineParents}
          onChange={(e) => update("divineParents", e.target.value)}
          className={inputClassName}
        />
      </Field>

      <section className="rounded-2xl border border-slate-200 bg-slate-50 p-5">
        <h2 className="text-xl font-semibold text-slate-900">업무수행능력평가</h2>
        <p className="mt-2 text-sm leading-6 text-slate-600">
          순(4) · 통(2) · 약(1) · 조(0.5) · 불(0)
        </p>

        <div className="mt-5 grid grid-cols-1 gap-4 sm:grid-cols-2">
          <EvaluationField label="전투" value={form.combat} onChange={(v) => update("combat", v)} grades={grades} />
          <EvaluationField label="실무" value={form.fieldwork} onChange={(v) => update("fieldwork", v)} grades={grades} />
          <EvaluationField label="영가상호작용" value={form.spiritInteraction} onChange={(v) => update("spiritInteraction", v)} grades={grades} />
          <EvaluationField label="능력" value={form.ability} onChange={(v) => update("ability", v)} grades={grades} />
        </div>
      </section>

      <Field label="요약">
        <textarea
          value={form.summary}
          onChange={(e) => update("summary", e.target.value)}
          rows={3}
          className={textareaClassName}
        />
      </Field>

      <Field label="상세 설명">
        <textarea
          value={form.description}
          onChange={(e) => update("description", e.target.value)}
          rows={6}
          className={textareaClassName}
        />
      </Field>

      <div className="flex justify-end">
        <button
          type="submit"
          className="rounded-2xl bg-sky-900 px-5 py-3 text-white transition hover:bg-sky-800"
        >
          {submitLabel}
        </button>
      </div>
    </form>
  );
}

function Field({
  label,
  children,
}: {
  label: string;
  children: React.ReactNode;
}) {
  return (
    <label className="block">
      <div className="mb-2 text-sm font-medium text-slate-700">{label}</div>
      {children}
    </label>
  );
}

function EvaluationField({
  label,
  value,
  onChange,
  grades,
}: {
  label: string;
  value: EvaluationGrade;
  onChange: (value: EvaluationGrade) => void;
  grades: readonly EvaluationGrade[];
}) {
  return (
    <label className="block">
      <div className="mb-2 text-sm font-medium text-slate-700">{label}</div>
      <select
        value={value}
        onChange={(e) => onChange(e.target.value as EvaluationGrade)}
        className={inputClassName}
      >
        {grades.map((grade) => (
          <option key={grade} value={grade}>
            {grade}
          </option>
        ))}
      </select>
    </label>
  );
}

const inputClassName =
  "h-12 w-full rounded-2xl border border-slate-300 bg-white px-4 text-sm outline-none focus:border-sky-400 focus:ring-2 focus:ring-sky-200";

const textareaClassName =
  "w-full rounded-2xl border border-slate-300 bg-white px-4 py-3 text-sm outline-none focus:border-sky-400 focus:ring-2 focus:ring-sky-200";