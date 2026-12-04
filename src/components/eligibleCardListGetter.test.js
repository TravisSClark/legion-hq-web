import cards from "constants/cards";
import { areRequirementsMet } from "./eligibleCardListGetter";

describe("card subtype requirement matching", () => {
  const hitTheDirtRequirements = cards.Ls.requirements;

  it("matches trooper subtypes containing trooper", () => {
    expect(areRequirementsMet(hitTheDirtRequirements, cards.if)).toBe(true);
    expect(
      areRequirementsMet(hitTheDirtRequirements, {
        cardSubtype: "future trooper",
        stats: { defense: "w" },
      }),
    ).toBe(true);
  });

  it("excludes droid trooper", () => {
    expect(
      areRequirementsMet(hitTheDirtRequirements, {
        cardSubtype: "droid trooper",
        stats: { defense: "w" },
      }),
    ).toBe(false);
  });

  it("preserves subtype-specific requirements for other upgrades", () => {
    expect(
      areRequirementsMet(cards.Bm.requirements, {
        cardSubtype: "droid trooper",
      }),
    ).toBe(true);
    expect(
      areRequirementsMet(cards.Ly.requirements, {
        cardSubtype: "heavy droid trooper",
      }),
    ).toBe(true);
    expect(
      areRequirementsMet(cards.Bq.requirements, {
        cardSubtype: "mandalorian trooper",
        keywords: ["Prepared Position"],
      }),
    ).toBe(false);
  });
});
