export type LawClause = {
  number: string;
  content: string;
};

export type LawArticle = {
  id: string;
  book: string;
  chapter: string;
  articleNumber: string;
  title: string;
  clauses: LawClause[];
  tags: string[];
  updatedAt: string;
};