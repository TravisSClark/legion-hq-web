import { getRankLimits } from "./listValidator";

describe("rank adjustments", () => {
  it("applies Entourage to the target unit's rank after equipped upgrades", () => {
    const rankLimits = getRankLimits({
      battleForce: null,
      mode: "standard mode",
      units: [
        {
          unitId: "Mt",
          count: 1,
          upgradesEquipped: [],
        },
        {
          unitId: "ic",
          count: 1,
          upgradesEquipped: ["Om"],
        },
      ],
    });

    expect(rankLimits.commander[1]).toBe(3);
    expect(rankLimits.support[1]).toBe(3);
  });
});
