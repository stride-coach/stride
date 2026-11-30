import { describe, expect, it } from "vitest";
import { updatedVersionHref } from "@/features/plans/review/unapplied";

function requestText(href: string) {
  return new URL(href, "https://stride.test").searchParams.get("text");
}

describe("updatedVersionHref", () => {
  it("asks the Coach for an updated version of the named proposal", () => {
    expect(requestText(updatedVersionHref("Bloc spécifique trail"))).toBe(
      "Ta proposition « Bloc spécifique trail » n’a pas pu être appliquée à mon plan. Peux-tu m’en proposer une version à jour, à partir de mon plan actuel ?",
    );
  });

  it("asks without a title when the proposal has none", () => {
    expect(requestText(updatedVersionHref(null))).toMatch(
      /^Ta proposition n’a pas pu être appliquée/,
    );
  });
});
