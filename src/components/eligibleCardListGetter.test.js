import cards from "constants/cards";
import {
  areRequirementsMet,
  getEligibleCommandsToAdd,
  getCommandCardsForUnit,
} from "./eligibleCardListGetter";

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
    expect(
      areRequirementsMet(hitTheDirtRequirements, {
        cardSubtype: "heavy droid trooper",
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

  it("returns only the command cards for a unit and its title", () => {
    const hanId = Object.keys(cards).find(
      (id) =>
        cards[id].cardType === "unit" &&
        cards[id].cardName === "Han Solo" &&
        cards[id].title === "Unorthodox General",
    );

    const commandCardIds = getCommandCardsForUnit(hanId);

    expect(commandCardIds).toEqual(
      expect.arrayContaining(["cf", "cm", "cs", "Fy"]),
    );
    expect(commandCardIds).not.toContain("Gb");
    expect(commandCardIds.every((id) => cards[id].commander)).toBe(true);
  });

  it("includes commanderless command cards restricted to the unit title", () => {
    const commandCardIds = getCommandCardsForUnit("Ff");

    expect(commandCardIds).toContain("Gc");
    expect(commandCardIds).not.toContain("rw");
  });

  it("allows mercenary Field Commander upgrades to unlock Ploy and Aggression", () => {
    const list = {
      faction: "mercenary",
      battleForce: "Shadow Collective",
      commandCards: [],
      units: [{ unitId: "sm", upgradesEquipped: [] }],
    };

    expect(getEligibleCommandsToAdd(list).validIds).not.toEqual(
      expect.arrayContaining(["rw", "rx"]),
    );

    list.units[0].upgradesEquipped = ["so"];

    expect(getEligibleCommandsToAdd(list).validIds).toEqual(
      expect.arrayContaining(["rw", "rx"]),
    );
  });
});
