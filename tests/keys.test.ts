import { describe, expect, it } from "vitest";
import { problemKey, tabStop } from "../src/engine/keys";

const q = { focus: "page", choices: 4, at: -1, hasAnswer: false, answered: false } as const;
const pick = (index: number) => ({ do: "pick", index });

describe("problemKey", () => {
  it("picks a choice with A–D or 1–4, wherever focus is", () => {
    for (const focus of ["page", "choice", "control"] as const) {
      expect(["a", "B", "c", "D"].map((k) => problemKey(k, { ...q, focus }))).toEqual([0, 1, 2, 3].map(pick));
      expect(["1", "2", "3", "4"].map((k) => problemKey(k, { ...q, focus }))).toEqual([0, 1, 2, 3].map(pick));
    }
  });

  it("ignores other keys, and letters past the last choice", () => {
    for (const k of ["e", "0", "5", "AB", "Tab", "Shift", "Dead", " ", ""]) expect(problemKey(k, q)).toBeNull();
    expect(problemKey("c", { ...q, choices: 2 })).toBeNull();
    expect(problemKey("3", { ...q, choices: 2 })).toBeNull();
  });

  it("never acts while someone is typing", () => {
    for (const k of ["a", "1", "Enter", "ArrowDown"])
      for (const answered of [false, true]) expect(problemKey(k, { ...q, focus: "typing", hasAnswer: true, answered })).toBeNull();
  });

  it("moves between choices with the arrow keys and wraps around", () => {
    const on = (key: string, at: number) => problemKey(key, { ...q, focus: "choice", at });
    expect(on("ArrowDown", 0)).toEqual(pick(1));
    expect(on("ArrowRight", 1)).toEqual(pick(2));
    expect(on("ArrowUp", 2)).toEqual(pick(1));
    expect(on("ArrowLeft", 1)).toEqual(pick(0));
    expect(on("ArrowDown", 3)).toEqual(pick(0));
    expect(on("ArrowUp", 0)).toEqual(pick(3));
  });

  it("leaves the arrow keys alone away from the choices, so the page still scrolls", () => {
    expect(problemKey("ArrowDown", q)).toBeNull();
    expect(problemKey("ArrowDown", { ...q, focus: "control" })).toBeNull();
  });

  it("submits with Enter from the page or a choice", () => {
    for (const focus of ["page", "choice"] as const) {
      expect(problemKey("Enter", { ...q, focus, hasAnswer: true })).toEqual({ do: "submit" });
      expect(problemKey("Enter", { ...q, focus, hasAnswer: true, answered: true })).toEqual({ do: "submit" });
    }
    expect(problemKey("Enter", { ...q, choices: 0, hasAnswer: true })).toEqual({ do: "submit" });
  });

  it("lets Enter press the link or button that has focus", () => {
    for (const answered of [false, true]) expect(problemKey("Enter", { ...q, focus: "control", hasAnswer: true, answered })).toBeNull();
  });

  it("lets Enter pick the choice that has focus when nothing is picked yet", () => {
    expect(problemKey("Enter", { ...q, focus: "choice", at: 0 })).toBeNull();
  });

  it("can't change the choice once it's been checked, or on a typed answer", () => {
    for (const k of ["b", "2", "ArrowDown"]) {
      expect(problemKey(k, { ...q, focus: "choice", at: 0, hasAnswer: true, answered: true })).toBeNull();
      expect(problemKey(k, { ...q, choices: 0 })).toBeNull();
    }
  });
});

describe("tabStop", () => {
  it("is the picked choice, or the first", () => {
    expect(tabStop(-1)).toBe(0);
    expect(tabStop(0)).toBe(0);
    expect(tabStop(2)).toBe(2);
  });
});
