import { useParams } from "react-router";
import { getStoredCharacterById } from "../../lib/gmCharacterStorage";

export function CharacterDetail() {
  const { id = "" } = useParams();
  const character = getStoredCharacterById(id);

  if (!character) {
    return <div className="p-8">인물을 찾을 수 없습니다.</div>;
  }

  return (
    <div className="min-h-screen p-8 bg-slate-100">
      <h1 className="text-3xl font-semibold">{character.name}</h1>

      <div className="mt-4 space-y-2 text-lg">
        <div>소속: {character.organization}</div>
        <div>직급: {character.rank}</div>
        <div>계약령: {character.contractorSpirit}</div>
      </div>

      <div className="mt-6">
        <h2 className="text-xl font-semibold">능력</h2>
        <div>{character.abilities.join(", ")}</div>
      </div>

      <div className="mt-6">
        <h2 className="text-xl font-semibold">업무 수행 평가</h2>
        <div>전투: {character.evaluation.combat}</div>
        <div>실무: {character.evaluation.fieldwork}</div>
        <div>영가 상호작용: {character.evaluation.spiritInteraction}</div>
        <div>능력: {character.evaluation.ability}</div>
      </div>

      <div className="mt-6">
        <h2 className="text-xl font-semibold">설명</h2>
        <p className="mt-2">{character.description}</p>
      </div>
    </div>
  );
}