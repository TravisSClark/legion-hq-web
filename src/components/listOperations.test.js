import cards from "constants/cards";
import {
  getSpecialSlots,
  getUpgradePointDelta,
} from "./cardInteractions";
import {
  addUnit,
  equipUpgrade,
  sortUpgrades,
  unequipUpgrade,
  updateBattleforceChoiceUpgradeSlots,
} from "./listOperations";

function makeList(choices, units = []) {
  return {
    battleForce: "Custom Clone Battalion",
    choices,
    units,
    commandCards: [],
    primaryCards: [],
    secondaryCards: [],
    advantageCards: [],
  };
}

function makeUnit(unitId, additionalUpgradeSlots = []) {
  const upgradeCount = unitId === "fz" ? 6 : 5;
  return {
    unitId,
    count: 1,
    upgradesEquipped: Array(upgradeCount + additionalUpgradeSlots.length).fill(
      null,
    ),
    additionalUpgradeSlots,
    specialUpgradeSlots: [],
  };
}

describe("upgrade point interactions", () => {
  it("applies the Wookiee War Grove discount only to the matching unit", () => {
    const list = { battleForce: "Wookiee War Grove" };

    expect(getUpgradePointDelta(list, { unitId: "Nn" }, "df")).toBe(-6);
    expect(getUpgradePointDelta(list, { unitId: "other" }, "df")).toBeUndefined();
    expect(
      getUpgradePointDelta({ battleForce: "Other" }, { unitId: "Nn" }, "df"),
    ).toBeUndefined();
  });
});

describe("battleforce choice upgrade slots", () => {
  it("adds the specified slots to matching units and removes them on deselection", () => {
    const list = makeList(
      ["Reinforced"],
      [makeUnit("fz"), makeUnit("Bi"), makeUnit("other")],
    );

    updateBattleforceChoiceUpgradeSlots(list);

    expect(list.units[0].additionalUpgradeSlots).toEqual(["personnel"]);
    expect(list.units[0].upgradesEquipped).toHaveLength(7);
    expect(list.units[1].additionalUpgradeSlots).toEqual(["personnel"]);
    expect(list.units[1].upgradesEquipped).toHaveLength(6);
    expect(list.units[2].additionalUpgradeSlots).toEqual([]);

    list.choices = [];
    updateBattleforceChoiceUpgradeSlots(list);

    expect(list.units[0].additionalUpgradeSlots).toEqual([]);
    expect(list.units[0].upgradesEquipped).toHaveLength(6);
    expect(list.units[1].additionalUpgradeSlots).toEqual([]);
    expect(list.units[1].upgradesEquipped).toHaveLength(5);
  });

  it("preserves other additional slots and applies active choices to new units", () => {
    const list = makeList(["Reinforced"], [makeUnit("fz", ["training"])]);

    updateBattleforceChoiceUpgradeSlots(list);

    expect(list.units[0].additionalUpgradeSlots).toEqual([
      "training",
      "personnel",
    ]);
    expect(list.units[0].upgradesEquipped).toHaveLength(8);

    list.choices = [];
    updateBattleforceChoiceUpgradeSlots(list);

    expect(list.units[0].additionalUpgradeSlots).toEqual(["training"]);
    expect(list.units[0].upgradesEquipped).toHaveLength(7);

    list.choices = ["Reinforced"];
    addUnit(list, "Bi");

    const newUnit = list.units.find((unit) => unit.unitId === "Bi");
    expect(newUnit.additionalUpgradeSlots).toEqual(["personnel"]);
    expect(newUnit.upgradesEquipped).toHaveLength(6);
  });
});

describe("restricted special upgrade slots", () => {
  it("gives white emplacement troopers a Hit the Dirt special slot", () => {
    const list = makeList([]);
    addUnit(list, "if");

    const mark2 = list.units[0];
    const hitTheDirtSlot = mark2.specialUpgradeSlots.find((slot) =>
      slot.upgrades.includes("Ls"),
    );

    expect(hitTheDirtSlot).toMatchObject({
      type: "training",
      upgrades: ["Ls"],
    });
    expect(mark2.upgradesEquipped).toHaveLength(cards.if.upgradeBar.length + 1);
  });

  it("does not give droid troopers the Hit the Dirt special slot", () => {
    ["droid trooper", "heavy droid trooper"].forEach((cardSubtype) => {
      const droidTrooper = {
        cardSubtype,
        stats: { defense: "w" },
        keywords: [],
      };

      expect(
        getSpecialSlots(droidTrooper).some((slot) =>
          slot.upgrades.includes("Ls"),
        ),
      ).toBe(false);
    });
  });

  it("restores special slots after removing an upgrade that adds the same slot type", () => {
    const list = makeList([]);
    addUnit(list, "ay");

    const { list: equippedList } = equipUpgrade(
      list,
      "UNIT_UPGRADE",
      0,
      1,
      "jn",
    );
    const updatedList = unequipUpgrade(equippedList, "UNIT_UPGRADE", 0, 1);
    const stormtroopers = updatedList.units.find(
      (unit) => unit.unitId === "ay",
    );

    expect(stormtroopers.specialUpgradeSlots).toEqual(
      getSpecialSlots(cards.ay),
    );
    expect(stormtroopers.upgradesEquipped).toHaveLength(
      cards.ay.upgradeBar.length + getSpecialSlots(cards.ay).length,
    );
  });

  it("keeps Mudtrooper training upgrades in their matching special slots", () => {
    const specialUpgradeSlots = getSpecialSlots(cards.Ne);
    const upgradesEquipped = Array(
      cards.Ne.upgradeBar.length + specialUpgradeSlots.length,
    ).fill(null);
    upgradesEquipped[cards.Ne.upgradeBar.length] = "Bo";
    upgradesEquipped[cards.Ne.upgradeBar.length + 1] = "Ls";

    const sortedUpgrades = sortUpgrades({
      unitId: "Ne",
      additionalUpgradeSlots: [],
      specialUpgradeSlots,
      upgradesEquipped,
    });

    specialUpgradeSlots.forEach((slot, index) => {
      const upgradeId = sortedUpgrades[cards.Ne.upgradeBar.length + index];
      expect(slot.upgrades).toContain(upgradeId);
    });
  });

  it("keeps the remaining upgrade in its matching special slot after removing another", () => {
    const list = makeList([]);
    addUnit(list, "Ne");

    const unit = list.units[0];
    unit.specialUpgradeSlots = getSpecialSlots(cards.Ne).reverse();
    const firstSpecialIndex = cards.Ne.upgradeBar.length;

    let updatedList = equipUpgrade(
      list,
      "UNIT_UPGRADE_SPECIAL",
      0,
      firstSpecialIndex + 1,
      "Bo",
    ).list;
    updatedList = equipUpgrade(
      updatedList,
      "UNIT_UPGRADE_SPECIAL",
      0,
      firstSpecialIndex,
      "Ls",
    ).list;
    updatedList = unequipUpgrade(
      updatedList,
      "UNIT_UPGRADE_SPECIAL",
      0,
      firstSpecialIndex,
    );

    const mudtroopers = updatedList.units.find((item) => item.unitId === "Ne");
    expect(mudtroopers.upgradesEquipped[firstSpecialIndex]).toBeNull();
    expect(mudtroopers.upgradesEquipped[firstSpecialIndex + 1]).toBe("Bo");
    expect(mudtroopers.specialUpgradeSlots[1].upgrades).toContain(
      mudtroopers.upgradesEquipped[firstSpecialIndex + 1],
    );
  });
});
