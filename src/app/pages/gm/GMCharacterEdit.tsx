import { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router";
import type { Character, EvaluationGrade } from "../../../types/archive";
import {
  getStoredCharacterById,
  joinCommaValues,
  splitCommaValues,
  updateStoredCharacter,
} from "../../../lib/gmCharacterStorage";
import { CharacterForm } from "./GMCharacterNew";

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

export function GMCharacterEdit() {
  const navigate = useNavigate();
  const { id = "" } = useParams();
  const [form, setForm] = useState<CharacterFormState | null>(null);

  useEffect(() => {
    const character = getStoredCharacterById(id);
    if (!character) {
      setForm(null);
      return;
    }

    setForm({
      name: character.name,
      organization: character.organization,
      rank: character.rank,
      contractorSpirit: character.contractorSpirit,
      abilities: joinCommaValues(character.abilities),
      divineParents: joinCommaValues(character.divineParents),
      combat: character.evaluation.combat,
      fieldwork: character.evaluation.fieldwork,
      spiritInteraction: character.evaluation.spiritInteraction,
      ability: character.evaluation.ability,
      summary: character.summary,
      description: character.description,
    });
  }, [id]);

  const update = (key: keyof CharacterFormState, value: string) => {
    setForm((prev) =>
      prev ? { ...prev, [key]: value as CharacterFormState[keyof CharacterFormState] } : prev,
    );
  };

  const submit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!form) return;

    if (!form.name.trim()) {
      alert("이름은 필수입니다.");
      return;
    }

    const nextCharacter: Character = {
      id,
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

    updateStoredCharacter(id, nextCharacter);
    navigate("/gm/characters");
  };

  return (
    <div className="min-h-screen bg-slate-100 px-4 py-6 sm:px-6 lg:px-8">
      <div className="mx-auto max-w-4xl">
        <main className="rounded-[2rem] border border-white/70 bg-white/85 p-6 shadow-[0_20px_60px_rgba(15,23,42,0.10)] sm:p-8">
          <header className="mb-8">
            <button
              type="button"
              onClick={() => navigate("/gm/characters")}
              className="mb-4 inline-flex rounded-xl bg-slate-100 px-4 py-2 text-sm text-slate-700 transition hover:bg-slate-200"
            >
              인물 관리로
            </button>

            <h1 className="text-3xl font-semibold text-slate-900">인물 수정</h1>
            <p className="mt-2 text-slate-600">
              기존 인물 데이터를 수정합니다.
            </p>
          </header>

          {!form ? (
            <div className="rounded-2xl border border-dashed border-slate-300 bg-slate-50 px-5 py-8 text-center text-slate-500">
              해당 인물을 찾을 수 없습니다.
            </div>
          ) : (
            <CharacterForm
              form={form}
              update={update}
              submit={submit}
              grades={grades}
              submitLabel="수정 저장"
            />
          )}
        </main>
      </div>
    </div>
  );
}