const FAVORITES_KEY = "eduadapt_favorites";

export interface FavoriteItem {
  id: string;
  type: "Curso" | "Faculdade";
  title: string;
  sub: string;
  tag: string;
}

export function getFavorites(): FavoriteItem[] {
  try {
    return JSON.parse(localStorage.getItem(FAVORITES_KEY) || "[]");
  } catch {
    return [];
  }
}

export function addFavorite(item: FavoriteItem) {
  const favs = getFavorites();
  if (!favs.some((f) => f.id === item.id)) {
    favs.push(item);
    localStorage.setItem(FAVORITES_KEY, JSON.stringify(favs));
  }
}

export function removeFavorite(id: string) {
  const favs = getFavorites().filter((f) => f.id !== id);
  localStorage.setItem(FAVORITES_KEY, JSON.stringify(favs));
}

export function isFavorite(id: string) {
  return getFavorites().some((f) => f.id === id);
}

const QUIZ_RESULT_KEY = "eduadapt_quiz_result";

export interface QuizResult {
  areas: { name: string; desc: string; match: number }[];
  date: string;
}

export function getQuizResult(): QuizResult | null {
  try {
    return JSON.parse(localStorage.getItem(QUIZ_RESULT_KEY) || "null");
  } catch {
    return null;
  }
}

export function setQuizResult(result: QuizResult) {
  localStorage.setItem(QUIZ_RESULT_KEY, JSON.stringify(result));
}
