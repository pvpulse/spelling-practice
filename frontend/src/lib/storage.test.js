import { exportAll, KEYS } from "@/lib/storage";

describe("exportAll", () => {
  beforeEach(() => {
    localStorage.clear();
  });

  test("exports the theme as its plain string value", () => {
    localStorage.setItem(KEYS.theme, "light");
    localStorage.setItem(KEYS.stats, JSON.stringify({ totalAttempted: 12 }));

    expect(exportAll()).toEqual({
      [KEYS.theme]: "light",
      [KEYS.stats]: { totalAttempted: 12 },
    });
  });

  test("skips malformed JSON entries without blocking other progress", () => {
    localStorage.setItem(KEYS.settings, "{not valid JSON");
    localStorage.setItem(KEYS.stats, JSON.stringify({ totalCorrect: 7 }));

    expect(exportAll()).toEqual({
      [KEYS.stats]: { totalCorrect: 7 },
    });
    expect(localStorage.getItem(KEYS.settings)).toBe("{not valid JSON");
  });
});
