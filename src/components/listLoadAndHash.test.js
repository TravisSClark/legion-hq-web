import { mergeLists } from "./listLoadAndHash";

function makeList(overrides = {}) {
  return {
    faction: "rebels",
    battleForce: "",
    mode: "500-point mode",
    units: [],
    commandCards: [],
    primaryCards: [],
    secondaryCards: [],
    advantageCards: [],
    ...overrides,
  };
}

describe("mergeLists", () => {
  it("adds command and battlefield cards from a template", () => {
    const destination = makeList();
    const template = makeList({
      units: [
        {
          unitId: "ac",
          count: 1,
          upgradesEquipped: [],
          additionalUpgradeSlots: [],
          specialUpgradeSlots: [],
        },
      ],
      commandCards: ["cf"],
      primaryCards: ["Ag"],
      secondaryCards: ["Aa"],
      advantageCards: ["yu"],
    });

    const mergedList = mergeLists(destination, template);

    expect(mergedList.commandCards).toContain("cf");
    expect(mergedList.primaryCards).toEqual(["Ag"]);
    expect(mergedList.secondaryCards).toEqual(["Aa"]);
    expect(mergedList.advantageCards).toEqual(["yu"]);
  });
});
