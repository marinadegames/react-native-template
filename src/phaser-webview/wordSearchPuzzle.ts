export type WordSolution = {
  word: string;
  cells: { row: number; col: number }[];
};

export type WordSearchPuzzle = {
  letters: string[][];
  solutions: WordSolution[];
};

export const DEFAULT_WORD_SEARCH: WordSearchPuzzle = {
  letters: [
    ["М", "О", "Л", "О", "К", "О"],
    ["К", "И", "Т", "Д", "Е", "Н"],
    ["Х", "Л", "Е", "Б", "С", "В"],
    ["Р", "Ы", "Б", "А", "Ы", "Т"],
    ["С", "О", "К", "М", "Р", "У"],
    ["К", "О", "Т", "Д", "О", "М"],
  ],
  solutions: [
    {
      word: "МОЛОКО",
      cells: [
        { row: 0, col: 0 },
        { row: 0, col: 1 },
        { row: 0, col: 2 },
        { row: 0, col: 3 },
        { row: 0, col: 4 },
        { row: 0, col: 5 },
      ],
    },
    {
      word: "КИТ",
      cells: [
        { row: 1, col: 0 },
        { row: 1, col: 1 },
        { row: 1, col: 2 },
      ],
    },
    {
      word: "ХЛЕБ",
      cells: [
        { row: 2, col: 0 },
        { row: 2, col: 1 },
        { row: 2, col: 2 },
        { row: 2, col: 3 },
      ],
    },
    {
      word: "РЫБА",
      cells: [
        { row: 3, col: 0 },
        { row: 3, col: 1 },
        { row: 3, col: 2 },
        { row: 3, col: 3 },
      ],
    },
    {
      word: "СОК",
      cells: [
        { row: 4, col: 0 },
        { row: 4, col: 1 },
        { row: 4, col: 2 },
      ],
    },
    {
      word: "СЫР",
      cells: [
        { row: 2, col: 4 },
        { row: 3, col: 4 },
        { row: 4, col: 4 },
      ],
    },
    {
      word: "КОТ",
      cells: [
        { row: 5, col: 0 },
        { row: 5, col: 1 },
        { row: 5, col: 2 },
      ],
    },
    {
      word: "ДОМ",
      cells: [
        { row: 5, col: 3 },
        { row: 5, col: 4 },
        { row: 5, col: 5 },
      ],
    },
  ],
};
