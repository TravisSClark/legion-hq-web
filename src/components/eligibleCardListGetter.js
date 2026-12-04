import battleForcesDict from "constants/battleForcesDict";
import cards, { cardIdsByType, upgradeIdsBySubtype } from "constants/cards";
import { sortCommandIds } from "./listOperations";
import matchesRequirementObject from "./requirementMatcher";
import { makeModifiedCard } from "./utility";

/**
 * Functions for getting the lists of eligible cards that can be added based on list state
 *
 */
const impRemnantUpgrades = [
  "ej",
  "ek",
  "iy",
  "fu",
  "gm",
  "gl",
  "en",
  "ja",
  // "Bo", // cheating ;)
];

/** 
 * Items in the requirements array or subarrays must be one of the following:
 * 
 * A match object (shortcut so we don't need to lead with AND for a single req).
 * Match objects support lodash partial matching and string `$contains` conditions.
 * 
 * 'NOT' followed by a lodash object to be negated
 * 'AND' followed by multiple lodash objects and/or more subarrays as && 
 * 'OR' followed by lodash objects and/or more subarrays as ||
 * 
 * ... else return true;
 * 
 * e.g. one of the most complicated requirements[] is for Echo, ARC Marksman:
 * "requirements": [
            "AND",
            {
                "cardSubtype": "clone trooper"
            },
            [
                "OR",
                {
                    "rank": "corps"
                },
                {
                    "rank": "special"
                }
            ]
        ],
 * 
 * 
 */
function areRequirementsMet(requirements, unitCard) {
  const operator = requirements[0];
  if (operator instanceof Object) {
    return matchesRequirementObject(unitCard, operator);
  } else if (operator === "NOT") {
    return !matchesRequirementObject(unitCard, requirements[1]);
  } else if (operator === "AND") {
    for (let i = 1; i < requirements.length; i++) {
      if (requirements[i] instanceof Array) {
        if (!areRequirementsMet(requirements[i], unitCard)) return false;
      } else if (requirements[i] instanceof Object) {
        if (!matchesRequirementObject(unitCard, requirements[i])) return false;
      }
    }
    return true;
  } else if (operator === "OR") {
    for (let i = 1; i < requirements.length; i++) {
      if (
        requirements[i] instanceof Array &&
        areRequirementsMet(requirements[i], unitCard)
      ) {
        return true;
      } else if (
        requirements[i] instanceof Object &&
        matchesRequirementObject(unitCard, requirements[i])
      ) {
        return true;
      }
    }
    return false;
  } else {
    // Empty array of requirements
    return true;
  }
}

function sortIds(ids) {
  const sortedIds = ids.sort((a, b) => {
    const cardA = cards[a];
    const cardB = cards[b];
    const nameA = cardA.displayName ? cardA.displayName : cardA.cardName;
    const nameB = cardB.displayName ? cardB.displayName : cardB.cardName;
    return nameA > nameB ? 1 : -1;
  });
  return sortedIds;
}

function sortUnitIds(ids, userSettings) {
  if (
    !userSettings ||
    !userSettings.sortType ||
    userSettings.sortType === "default" ||
    userSettings.sortType === "name"
  ) {
    const sortedIds = ids.sort((a, b) => {
      const cardA = cards[a];
      const cardB = cards[b];

      // TODO breaks if we get a cross-faction battleforce or etc
      if (
        cardA.faction !== cardB.faction &&
        userSettings?.sortType !== "name"
      ) {
        return cardA.faction === "mercenary" ? 1 : -1;
      }

      return cardA.cardName > cardB.cardName ? 1 : -1;
    });
    return sortedIds;
  } else if (userSettings.sortType === "points") {
    const sortedIds = ids.sort((a, b) => {
      const cardA = cards[a];
      const cardB = cards[b];
      return cardA.cost < cardB.cost ? -1 : 1;
    });
    return sortedIds;
  }
}

function sortUpgradeIds(ids, userSettings) {
  if (
    !userSettings ||
    !userSettings.sortType ||
    userSettings.sortType === "default" ||
    userSettings.sortType === "name"
  ) {
    const sortedIds = ids.sort((a, b) => {
      const cardA = cards[a];
      const cardB = cards[b];
      if (userSettings?.sortType === "default") {
        if (cardA.isUnique && !cardB.isUnique) return -1;
        if (!cardA.isUnique && cardB.isUnique) return 1;
        if (cardA.uniqueCount && !cardB.uniqueCount) return -1;
        if (!cardA.uniqueCount && cardB.uniqueCount) return 1;
        if (cardA.requirements && cardB.requirements) {
          if (
            cardA.requirements.find((req) => Object.hasOwn(req, "cardName")) &&
            !cardB.requirements.find((req) => Object.hasOwn(req, "cardName"))
          )
            return -1;

          if (
            !cardA.requirements.find((req) => Object.hasOwn(req, "cardName")) &&
            cardB.requirements.find((req) => Object.hasOwn(req, "cardName"))
          )
            return 1;
        }
      }
      const nameA = cardA.displayName ? cardA.displayName : cardA.cardName;
      const nameB = cardB.displayName ? cardB.displayName : cardB.cardName;
      return nameA > nameB ? 1 : -1;
    });
    return sortedIds;
  } else if (userSettings.sortType === "points") {
    const sortedIds = ids.sort((a, b) => {
      const cardA = cards[a];
      const cardB = cards[b];
      return cardA.cost < cardB.cost ? -1 : 1;
    });
    return sortedIds;
  }
}

function getEligibleUnitsToAdd(list, rank, userSettings) {
  const validUnitIds = [];
  const cardsById = cardIdsByType.unit;
  const uniqueCardNames = getListUniques(list, "name");
  const battleForce = battleForcesDict[list.battleForce];

  for (let i = 0; i < cardsById.length; i++) {
    const id = cardsById[i];
    const card = cards[id];

    if (card.isUnreleased && !userSettings.showUnreleasedCards) continue;

    if (!battleForce) {
      if (
        list.faction !== card.faction &&
        (!card.affiliations ||
          (card.affiliations && !card.affiliations.includes(list.faction)))
      )
        continue;
      if (card.rank !== rank) continue;
    } else {
      // If a unit builds as corps per BF, just have it show in both corps and sf lists
      if (rank === "corps" && battleForce?.rules?.buildsAsCorps?.includes(id));
      else if (
        !battleForce[rank].includes(id) &&
        !(
          battleForce.choices &&
          list.choices?.some((choice) =>
            battleForce.choices
              .find((bfchoice) => bfchoice.name === choice)
              ?.add?.includes(id),
          )
        )
      )
        // do nothing
        continue;
      else if (card.rank !== rank) continue;
    }

    if (
      uniqueCardNames.includes(card.cardName) ||
      uniqueCardNames.includes(card.title)
    )
      continue;

    if (card.specialIssue && card.specialIssue !== list.battleForce) continue;

    const detachmentUnit = card.keywords.find(
      (keyword) => keyword.name === "Detachment",
    );
    // Show detachment units only after their detach target is present in list
    if (detachmentUnit && !(battleForce?.rules?.ignoreDetach === id)) {
      let detachmentPair = [0, 0];
      for (let i = 0; i < list.units.length; i++) {
        const unit = list.units[i];
        const unitCard = cards[unit.unitId];
        // parent loop
        if (
          (unit.unitName === detachmentUnit.value && unit.unitId !== id) ||
          unitCard.rank === detachmentUnit.value
        )
          detachmentPair[0] += unit.count;
        if (unit.unitId === id) detachmentPair[1] += unit.count;
      }
      if (detachmentPair[0] > detachmentPair[1]) validUnitIds.push(id);
    } else {
      validUnitIds.push(id);
    }
  }
  return sortUnitIds(validUnitIds, userSettings);
}

function getEligibleCcs(list) {
  const validCcs = [];
  const pipCounts = { 1: 0, 2: 0, 3: 0 };
  list.commandCards.forEach((id) => {
    pipCounts[cards[id].cardSubtype] += 1;
  });

  const cardNames = list.units.map((u) => cards[u.unitId].cardName);
  // const uniqueCardNames = list.units.filter(u=>cards[u.unitId].isUnique).map(u=>cards[u.unitId].cardName);
  const listCounterparts = [];

  list.units.forEach((u) => {
    if (u.counterpart && u.counterpart.count > 0) {
      listCounterparts.push(cards[u.counterpart.counterpartId].cardName);
    }
  });

  cardIdsByType["command"].forEach((id) => {
    const card = cards[id];

    if (pipCounts[card.cardSubtype] > 1) return false;
    if (card.faction && !list.faction.includes(card.faction)) return false;
    if (card.battleForce && card.battleForce !== list.battleForce) return false;

    if (list.commandCards.includes(id)) return false;

    if (
      card.commander &&
      !commandCardMatchesUnits(card, cardNames, listCounterparts)
    )
      return false;
    if (card.requirements) {
      let requirementsMet = false;
      let i = 0;
      while (!requirementsMet && i < list.units.length) {
        const unitCardCopy = makeModifiedCard(
          list.units[i].unitId,
          list.units[i].upgradesEquipped,
          list.faction,
          list.battleForce,
        );
        requirementsMet = areRequirementsMet(card.requirements, unitCardCopy);
        i++;
      }
      if (!requirementsMet) return false;
    }

    if (id === "aa") return false; // Standing Orders

    validCcs.push(id);
    return true;
  });

  return validCcs;
}

function commandCardMatchesUnits(card, cardNames, counterpartNames) {
  const commanders = Array.isArray(card.commander)
    ? card.commander
    : [card.commander];

  if (commanders[0] === "AND") {
    for (let i = 1; i < commanders.length; i++) {
      if (
        !cardNames.includes(commanders[i]) &&
        !counterpartNames.includes(commanders[i])
      ) {
        return false;
      }
    }
  }

  return (
    cardNames.some((name) => commanders.includes(name)) ||
    counterpartNames.some((name) => commanders.includes(name))
  );
}

function getCommandCardsForUnit(unitId) {
  const unitCard = cards[unitId];
  if (!unitCard || unitCard.cardType !== "unit") return [];

  const unitNames = [unitCard.cardName, unitCard.title].filter(Boolean);
  const commandCardIds = cardIdsByType.command.filter((id) => {
    const card = cards[id];
    const commanders = Array.isArray(card.commander)
      ? card.commander
      : [card.commander];
    const commanderMatches =
      card.commander &&
      unitNames.some((name) => commanders.includes(name));
    const titleMatches =
      !card.commander &&
      hasMatchingTitleRequirement(card.requirements, unitCard.title);
    if (!commanderMatches && !titleMatches) return false;

    // Don't want the generic command cards
    if (card.faction && card.faction !== unitCard.faction) return false;
    if (card.requirements && !areRequirementsMet(card.requirements, unitCard))
      return false;

    return true;
  });

  return sortCommandIds(commandCardIds);
}

function hasMatchingTitleRequirement(requirements, title) {
  if (!title) return false;
  if (Array.isArray(requirements)) {
    if (requirements[0] === "NOT") return false;
    return requirements.some(
      (requirement) =>
        typeof requirement !== "string" &&
        hasMatchingTitleRequirement(requirement, title),
    );
  }
  if (
    requirements &&
    typeof requirements === "object" &&
    Object.hasOwn(requirements, "title")
  ) {
    return requirements.title === title;
  }
  return false;
}

function getEligibleCommandsToAdd(list) {
  const validCommandIds = getEligibleCcs(list);

  return {
    validIds: sortCommandIds(validCommandIds),
    invalidIds: [], // sortCommandIds(invalidCommandIds)
  };
}

function getEligibleUpgrades(
  userSettings,
  list,
  upgradeType,
  unitId,
  upgradesEquipped = [],
) {
  const validUpgradeIds = [];
  const invalidUpgradeIds = [];

  if (!unitId) return { validUpgradeIds: [], invalidUpgradeIds: [] };

  const uniqueCardNames = getListUniques(list, "name");
  const unitCardCopy = makeModifiedCard(
    unitId,
    upgradesEquipped,
    list.faction,
    list.battleForce,
  );

  if (upgradeIdsBySubtype[upgradeType]) {
    for (let i = 0; i < upgradeIdsBySubtype[upgradeType].length; i++) {
      const id = upgradeIdsBySubtype[upgradeType][i]; //cardIdsByType['upgrade'][i];
      const card = cards[id];

      if (card.cardSubtype !== upgradeType) continue;

      if (card.isUnique) {
        if (
          list.battleForce &&
          list.battleForce === "224th Armored Division" &&
          ["Ce", "Cg", "Ch", "Cf"].includes(id)
        ) {
        } else if (uniqueCardNames.includes(card.cardName)) continue;
      }

      if (card.specialIssue && card.specialIssue !== list.battleForce) continue;

      let alreadyEquippedOrLeader = false;
      upgradesEquipped.forEach((u) => {
        if (u == null) return;

        let uCard = cards[u];
        if (
          uCard.keywords?.includes("Leader") &&
          card.keywords?.includes("Leader")
        )
          alreadyEquippedOrLeader = true;
        if (id === u || uCard.cardName === card.cardName)
          alreadyEquippedOrLeader = true;
      });
      if (alreadyEquippedOrLeader) continue;

      if (card.isUnreleased && !userSettings.showUnreleasedCards) continue;

      if (
        card.choice &&
        (!battleForcesDict[list.battleForce]?.choices ||
          !list.choices?.includes(card.choice))
      )
        continue;

      if (list.battleForce) {
        if (
          battleForcesDict[list.battleForce].disallowedUpgrades &&
          battleForcesDict[list.battleForce].disallowedUpgrades.includes(id)
        )
          continue;

        if (
          battleForcesDict[list.battleForce].allowedUpgrades.includes(id) &&
          areRequirementsMet(card.requirements, unitCardCopy)
        ) {
          validUpgradeIds.push(id);
          continue;
        }

        if (
          card.isUnique &&
          !battleForcesDict[list.battleForce].allowedUpgrades.includes(id)
        )
          continue;

        // Imp remnant's mixed heavies rule (and a cheat to get Imp March working)
        if (
          list.battleForce === "Imperial Remnant" &&
          // card.cardSubtype === "heavy weapon" &&
          unitCardCopy.cardSubtype === "trooper" &&
          impRemnantUpgrades.includes(id)
        ) {
          validUpgradeIds.push(id);
          continue;
        }
      }

      if (card.faction && card.faction !== "" && list.faction !== card.faction)
        continue;

      if (card.affiliations && !card.affiliations.includes(list.faction))
        continue;

      if (
        card.battleForce &&
        card.battleForce !== "" &&
        list.battleForce !== card.battleForce
      )
        continue;

      if (
        list.battleForce === "Irregulars" &&
        ["on", "bh", "Fe"].includes(unitCardCopy.id)
      ) {
        unitCardCopy.faction = "rebels";
        unitCardCopy.affiliation = "";
      }

      // The 'normal' way to check for an upgrade - see if the unit meets the upgrade's requirements
      if (areRequirementsMet(card.requirements, unitCardCopy)) {
        validUpgradeIds.push(id);
      } else {
        invalidUpgradeIds.push(id);
      }
    }
  }

  return {
    validIds: sortUpgradeIds(validUpgradeIds, userSettings),
    invalidIds: sortIds(invalidUpgradeIds),
  };
}

function getEligibleBattlesToAdd(list, type) {
  const validIds = [];
  const invalidIds = [];

  let currentCards;
  if (type === "primary") currentCards = list.primaryCards;
  else if (type === "secondary") currentCards = list.secondaryCards;
  else if (type === "advantage") currentCards = list.advantageCards;
  else return;
  cardIdsByType["battle"].forEach((id) => {
    const card = cards[id];
    if (card.cardSubtype !== type) return;
    if (currentCards.includes(id)) return;
    if (card.faction && card.faction !== list.faction) return;
    if (currentCards.length >= 3) {
      invalidIds.push(id);
    } else if (list.mode === "500-point mode") {
      if (card.keywords?.includes("Recon")) validIds.push(id);
      else invalidIds.push(id);
    } else {
      if (card.keywords?.includes("Recon")) invalidIds.push(id);
      else validIds.push(id);
    }
  });
  return { validIds, invalidIds };
}

function unitHasUniques(unit) {
  if (unit.counterpartId) {
    return true;
  }
  const unitCard = cards[unit.unitId];
  let hasUniques = unitCard.isUnique;

  if (!hasUniques) {
    unit.upgradesEquipped.forEach((up) => {
      if (cards[up]?.isUnique) hasUniques = true;
    });
  }
  return hasUniques;
}

function getListUniques(list, field) {
  const uniques = [];

  list.units.forEach((u) => {
    if (cards[u.unitId]?.isUnique) {
      uniques.push(field === "id" ? u.unitId : cards[u.unitId].cardName);
    } else if (cards[u.unitId]?.isUniqueTitle) {
      uniques.push(field === "id" ? u.unitId : cards[u.unitId].title);
    }
    u.upgradesEquipped.forEach((up) => {
      if (cards[up]?.isUnique) {
        uniques.push(field === "id" ? up : cards[up].cardName);
      }
    });
    // TODO counterpart check COULD go here, but currently no counterparts have non-unique parent cards (and I suspect it will stay that way)
  });

  return uniques;
}

function findUnitIndexInList(unit, list) {
  // A unit matches if:
  // unit ids match
  // selected upgrades match
  // *technically* if counterparts match, but so far, all of those have been unique cards

  let index = -1;

  list.units.forEach((listUnit, listIndex) => {
    if (listUnit.unitId === unit.unitId) {
      let upgradesMatch = true;
      let i = 0;
      let endLoop =
        unit.upgradesEquipped.length < listUnit.upgradesEquipped.length
          ? listUnit.upgradesEquipped.length
          : unit.upgradesEquipped.length;
      while (upgradesMatch && i < endLoop) {
        if (unit.upgradesEquipped[i] !== listUnit.upgradesEquipped[i]) {
          upgradesMatch = false;
        }
        i++;
      }
      if (upgradesMatch) index = listIndex;
    }
  });

  return index;
}

// NOT a strict match for this file, going to call "good enough"
function getUpgradeBar(unit) {
  if (!unit) {
    return [];
  }

  const unitCard = cards[unit.unitId];

  return [
    ...unitCard.upgradeBar,
    ...unit.additionalUpgradeSlots,
    ...unit.specialUpgradeSlots,
  ];
}

export {
  getEligibleBattlesToAdd,
  getEligibleUnitsToAdd,
  getEligibleCommandsToAdd,
  getCommandCardsForUnit,
  getEligibleUpgrades,
  unitHasUniques,
  getListUniques,
  findUnitIndexInList,
  areRequirementsMet,
  impRemnantUpgrades,
  getUpgradeBar,
};
