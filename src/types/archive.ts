export type EvaluationGrade = "순" | "통" | "약" | "조" | "불";

export type CharacterEvaluation = {
  combat: EvaluationGrade;
  fieldwork: EvaluationGrade;
  spiritInteraction: EvaluationGrade;
  ability: EvaluationGrade;
};

export type Character = {
  id: string;
  name: string;
  organization: string;
  rank: string;
  contractorSpirit: string;
  abilities: string[];
  divineParents: string[];
  evaluation: CharacterEvaluation;
  summary: string;
  description: string;
  updatedAt: string;
};