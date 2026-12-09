/* eslint-disable react-hooks/exhaustive-deps */
import React, {
  useState,
  useEffect,
  useContext,
  createContext,
  useRef,
} from "react";
import { useLocation, useNavigate } from "react-router-dom";
import Axios from "axios";
import { initialLists } from "../Pages";
import DataContext from "context/DataContext";
import ErrorFallback from "common/ErrorFallback";
import LoadingWidget from "common/LoadingWidget";
import factions from "constants/factions";
import cards from "constants/cards";
import urls from "constants/urls";
import xapikey from "constants/ssl";
import {
  addUnit,
  incrementUnit,
  decrementUnit,
  addCommand,
  removeCommand,
  addCounterpart,
  removeCounterpart,
  addBattle,
  removeBattle,
  equipUpgrade,
  unequipUpgrade,
  countPoints,
  consolidate,
  updateSpecialUpgradeSlots,
  updateBattleforceChoiceUpgradeSlots,
} from "components/listOperations";
import listTemplate from "constants/listTemplate";
import generateLink from "pages/List/ListExtras/generateLink";
import {
  validateList,
  checkValidCards,
  getRankLimits,
} from "components/listValidator";

import { getUpgradeBar } from "components/eligibleCardListGetter";
import {
  mergeLists,
  convertHashToList,
  changeListTitle,
  setListMode,
} from "components/listLoadAndHash";

const ListContext = createContext();
const httpClient = Axios.create();
httpClient.defaults.timeout = 100000;
let config = {
  headers: {
    "x-api-key": xapikey,
  },
};

export function ListProvider({ width, children, slug, listHash }) {
  const location = useLocation();
  const navigate = useNavigate();
  const {
    userId,
    userSettings,
    userLists,
    setUserLists,
    goToPage,
    isNewList,
    setIsNewList,
  } = useContext(DataContext);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [status, setStatus] = useState("idle");
  const [error, setError] = useState();
  const [message, setMessage] = useState();
  const [listSaveMessage, setListSaveMessage] = useState();
  const [currentList, setCurrentList] = useState();
  const [leftPaneWidth, setLeftPaneWidth] = useState(0);
  const [rightPaneWidth, setRightPaneWidth] = useState(0);
  const [modalContent, setModalContent] = useState();
  const [cardPaneFilter, setCardPaneFilter] = useState({ action: "DISPLAY" });
  const [isKillPointMode, setIsKillPointMode] = useState(false);
  const [currentKillPoints, setCurrentKillPoints] = useState(0);
  const [isBattleforceChoicesOpen, setIsBattleforceChoicesOpen] =
    useState(true);
  const [isCustomClanChoicesOpen, setIsCustomClanChoicesOpen] =
    useState(true);
  const [validationIssues, setValidationIssues] = useState([]);
  const [rankLimits, setRankLimits] = useState();
  const previousRoute = useRef({ slug, listHash });

  // Reload when the selected list or its share hash changes.
  // eslint-disable-next-line react-hooks/exhaustive-deps
  useEffect(() => {
    if (
      currentList &&
      location.pathname === new URL(generateLink(currentList)).pathname
    ) {
      return;
    }

    const hasList = userLists?.find(
      (list) => list?.listId === slug && list?.createdAt,
    );

    if (hasList) {
      updateThenValidateList(JSON.parse(JSON.stringify(hasList)));
    } else if (slug in factions) {
      if (listHash) {
        // route '/list/rebels/{listHash}' gets from the hash
        const convertedList = convertHashToList(slug, listHash);
        if (convertedList) updateThenValidateList({ ...convertedList });
      } else
        // route '/list/rebels' fetches the rebel list from storage
        updateThenValidateList(JSON.parse(JSON.stringify(initialLists[slug])));
    }
    // route '/list/1b2f34' fetches list 1b2f34 from database
    else if (slug !== "") {
      setStatus("loading");
      httpClient
        .get(`${urls.api}/lists/${slug}`, config)
        .then((response) => {
          if (Object.keys(response.data).length) {
            let loadedList = response.data;
            let oldCounterparts = ["lw", "ji", "jj"];
            loadedList.units = loadedList.units.filter((unit) => {
              return !oldCounterparts.includes(unit.unitId);
            });
            updateThenValidateList(loadedList);
            const listIndex = userLists?.findIndex(
              (list) => list.listId === slug,
            );
            if (listIndex !== -1) {
              userLists[listIndex] = loadedList;
              setUserLists(userLists);
            }
          } else setError(`List ${slug} not found.`);
          setStatus("idle");
        })
        .catch((err) => {
          setMessage(`Failed to fetch list (id=${slug})`);
          setError(err);
          setStatus("idle");
        });
    }
  }, [slug, listHash]);

  useEffect(() => {
    const routeChanged =
      previousRoute.current.slug !== slug ||
      previousRoute.current.listHash !== listHash;
    previousRoute.current = { slug, listHash };

    if (routeChanged || !currentList || currentList.listId) return;

    const sharePath = new URL(generateLink(currentList)).pathname;
    if (location.pathname !== sharePath) {
      navigate(sharePath, { replace: true });
    }
  }, [currentList, listHash, location.pathname, navigate, slug]);

  // compiler warns about not using hash or loaded lists in this effect; doing so makes us do inf ops and freeze
  // This effect intentionally handles a one-time transition from new-list state.
  // eslint-disable-next-line react-hooks/exhaustive-deps
  useEffect(() => {
    if (width === "xs" || width === "sm") {
      setLeftPaneWidth(12);
      setRightPaneWidth(0);
    } else {
      setLeftPaneWidth(6);
      setRightPaneWidth(6);
    }
  }, [width]);

  useEffect(() => {
    if (width === "xs" || width === "sm") {
      if (cardPaneFilter.action === "DISPLAY") {
        setLeftPaneWidth(12);
        setRightPaneWidth(0);
      } else {
        setLeftPaneWidth(0);
        setRightPaneWidth(12);
      }
    }
  }, [width, cardPaneFilter]);

  useEffect(() => {
    if (isNewList) {
      updateThenValidateList(JSON.parse(JSON.stringify(initialLists[slug])));
      setIsNewList(false);
    }
  }, [isNewList, slug]);

  // TODO needs some intelligence/context to know WHAT needs validation after a given list change.
  // There are edges all over and it doesn't *seem* like this "check everything" check chugs too hard,
  // but it's still bad from a performance perspective
  const updateThenValidateList = (list) => {
    let revisedList = checkValidCards(list);
    revisedList = updateBattleforceChoiceUpgradeSlots(revisedList);
    const rankLimits = getRankLimits(revisedList);

    // little gross, but fixes issue with 'legacy' lists before specialSlots were added
    // should be a one-time op per list
    revisedList.units.forEach((u) => {
      if (!u.specialUpgradeSlots) {
        let unitCard = cards[u.unitId];
        let maxUnitUpgrades =
          unitCard.upgradeBar.length + u.additionalUpgradeSlots.length;
        let popped = [];

        while (u.upgradesEquipped.length > maxUnitUpgrades) {
          popped.push(u.upgradesEquipped.pop());
        }
        popped = popped.filter((u) => u !== null);

        u.specialUpgradeSlots = [];
        updateSpecialUpgradeSlots(list, u);

        popped.forEach((p) => {
          u.specialUpgradeSlots.forEach((s, i) => {
            if (s.upgrades.includes(p)) {
              u.upgradesEquipped[maxUnitUpgrades + i] = p;
            }
          });
        });

        // console.log(JSON.stringify(u));
      }
    });

    revisedList = countPoints(revisedList);
    setCurrentList(revisedList);
    setValidationIssues(validateList(revisedList, rankLimits));
    setRankLimits(rankLimits);
  };

  // Allows entry from non-routed sources, e.g. JSON import
  const loadList = (list) => {
    updateThenValidateList(consolidate(list));
  };

  const reorderUnits = (startIndex, endIndex) => {
    function reorder(arr) {
      const result = Array.from(arr);
      const [removed] = result.splice(startIndex, 1);
      result.splice(endIndex, 0, removed);
      return result;
    }
    currentList.units = reorder(currentList.units, startIndex, endIndex);
    setCurrentList({ ...currentList });
  };

  const handleClearList = () => {
    setCardPaneFilter({ action: "DISPLAY" });
    const newList = JSON.parse(JSON.stringify(listTemplate));
    if (currentList.faction === "mercenary")
      newList.battleForce = "Shadow Collective";
    if (currentList.faction === "mandalorians")
      newList.battleForce = "Mandalorian Clans";
    updateThenValidateList({ ...newList, faction: currentList.faction });
  };

  const handleChangeTitle = (title) =>
    setCurrentList({ ...changeListTitle(currentList, title) });

  const handleChangeMode = (mode) => {
    updateThenValidateList({ ...setListMode(currentList, mode) });
  };

  const handleChangeNotes = (notes) =>
    setCurrentList({ ...currentList, notes: notes.substring(0, 1500) });

  const setCardSelectorToNextUpgradeSlot = (
    list,
    action,
    unitIndex,
    upgradeIndex,
    getNewType = false,
  ) => {
    const unit = list.units[unitIndex];

    // These might be a bad pattern, but they sort of are needed for confirming we haven't exceeded the total upgrade count when cascading
    let upgradesEquipped = unit.upgradesEquipped;
    let upgradeBar = getUpgradeBar(unit);

    let filter = null;

    if (userSettings && userSettings.cascadeUpgradeSelection === "yes") {
      let getFilter; // function getFilter(index)  -> returns a cardselector filter if one is applicable for proposed next index and current action

      // Create a function for each action type that will return a CardSelector filter after adding an upgrade (or null if no selector valid) for the next upgrade index
      switch (action) {
        case "COUNTERPART_UPGRADE":
          // this could probably re-use default by changing upgradesEquipped and upgradeBar; leaving it alone for now
          // since it works and there's currently 1 counterpart upgrade slot in the entire game for now, lol
          upgradesEquipped = unit.counterpart.upgradesEquipped;
          upgradeBar = cards[unit.counterpart.counterpartId].upgradeBar;

          getFilter = (index) => {
            if (!upgradesEquipped[index]) {
              return {
                action,
                unitIndex,
                upgradeIndex: index,
                upgradeType: upgradeBar[index],
                unitId: unit.unitId,
                upgradesEquipped,
              };
            }
            return null;
          };
          break;

        default:
          // If the next upgrade is empty on UNIT_UPGRADE, get me a selector for that next slot, if used, return null
          getFilter = (index, getNewType) => {
            if (!upgradesEquipped[index]) {
              if (
                !getNewType ||
                upgradeBar[upgradeIndex] !== upgradeBar[index]
              ) {
                return {
                  action,
                  unitIndex,
                  upgradeIndex: index,
                  upgradeType: upgradeBar[index],
                  unitId: unit.unitId,
                  upgradesEquipped: unit.upgradesEquipped,
                };
              }
            }
            return null;
          };
      }

      let nextUpgradeIndex = (upgradeIndex + 1) % upgradesEquipped.length;
      let count = 0;

      while (filter == null && count < upgradesEquipped.length) {
        filter = getFilter(nextUpgradeIndex, getNewType);
        count++;
        nextUpgradeIndex = (nextUpgradeIndex + 1) % upgradesEquipped.length;
      }
    }

    if (filter) {
      setCardPaneFilter(filter, getNewType);
    } else {
      setCardPaneFilter({ action: "DISPLAY" });
    }
  };

  const handleEquipUpgrade = (
    action,
    unitIndex,
    upgradeIndex,
    upgradeId,
    isApplyToAll,
  ) => {
    const { list: newList, unitIndex: newUnitIndex } = equipUpgrade(
      currentList,
      action,
      unitIndex,
      upgradeIndex,
      upgradeId,
      isApplyToAll,
    );

    setCardSelectorToNextUpgradeSlot(
      newList,
      action,
      newUnitIndex,
      upgradeIndex,
    );

    updateThenValidateList({ ...newList });
  };

  const handleUnequipUpgrade = (action, unitIndex, upgradeIndex) => {
    setCardPaneFilter({ action: "DISPLAY" });
    const newList = unequipUpgrade(
      currentList,
      action,
      unitIndex,
      upgradeIndex,
    );
    updateThenValidateList({ ...newList });
  };
  const handleAddUnit = (unitId, stackSize) => {
    if (width === "xs" || width === "sm") {
      setCardPaneFilter({ action: "DISPLAY" });
    }
    const newList = addUnit(currentList, unitId, stackSize, userSettings);
    updateThenValidateList({ ...newList });
  };
  const handleAddCommand = (commandId) => {
    const newList = addCommand(currentList, commandId);
    setCurrentList({ ...newList });
  };
  const handleRemoveCommand = (commandIndex) => {
    const newList = removeCommand(currentList, commandIndex);
    setCurrentList({ ...newList });
  };
  const handleAddBattle = (type, battleId) => {
    const { list, nextType } = addBattle(currentList, type, battleId);

    if (
      userSettings &&
      userSettings.cascadeUpgradeSelection === "yes" &&
      nextType !== type
    ) {
      if (nextType) {
        setCardPaneFilter({
          action: "BATTLE",
          type: nextType,
        });
      } else {
        setCardPaneFilter({
          action: "DISPLAY",
        });
      }
    }

    setCurrentList({ ...list });
  };
  const handleRemoveBattle = (type, battleId) => {
    const newList = removeBattle(currentList, type, battleId);
    setCurrentList({ ...newList });
  };
  const handleAddCounterpart = (unitIndex, counterpartId) => {
    setCardPaneFilter({ action: "DISPLAY" });
    const newList = addCounterpart(currentList, unitIndex, counterpartId);
    updateThenValidateList({ ...newList });
  };
  const handleRemoveCounterpart = (unitIndex) => {
    setCardPaneFilter({ action: "DISPLAY" });
    const newList = removeCounterpart(currentList, unitIndex);
    updateThenValidateList({ ...newList });
  };
  const handleIncrementUnit = (index) => {
    let newList = incrementUnit(currentList, index);
    updateThenValidateList({ ...newList });
  };
  const handleDecrementUnit = (index) => {
    if (cardPaneFilter.action.includes("UPGRADE")) {
      setCardPaneFilter({ action: "DISPLAY" });
    }
    let newList = decrementUnit(currentList, index);
    updateThenValidateList({ ...newList });
  };

  const handleMergeList = (listToMerge) => {
    const mergeTemplate = (template) => {
      const newList = mergeLists(currentList, template);
      updateThenValidateList({ ...newList });
    };

    if (!listToMerge.listId) {
      mergeTemplate(listToMerge);
      return;
    }

    setStatus("loading");
    httpClient
      .get(`${urls.api}/lists/${listToMerge.listId}`, config)
      .then((response) => {
        if (!response.data || !Array.isArray(response.data.units)) {
          setMessage(`Failed to load template list (id=${listToMerge.listId})`);
          setError(new Error("Template list data is missing or invalid."));
          return;
        }

        mergeTemplate(response.data);
        setStatus("idle");
      })
      .catch((err) => {
        setMessage(`Failed to load template list (id=${listToMerge.listId})`);
        setError(err);
        setStatus("idle");
      });
  };
  const handleOpenModal = () => {
    setIsModalOpen(true);
  };
  const handleCloseModal = () => {
    setIsModalOpen(false);
    setModalContent();
  };
  const handleCardZoom = (cardId) => {
    setModalContent(cardId);
    setIsModalOpen(true);
  };
  const handleListSave = (list) => {
    if (!userId) return;
    const { _id, listId, ...rest } = list;
    if (listId) {
      httpClient
        .put(`${urls.api}/lists/${listId}?userId=${userId}`, list, config)
        .then((response) => {
          const updatedList = { ...list, updatedAt: response.data.updatedAt };
          setCurrentList(updatedList);
          setUserLists((lists) =>
            lists
              .map((savedList) =>
                savedList.listId === listId ? updatedList : savedList,
              )
              .sort((a, b) => b.updatedAt.localeCompare(a.updatedAt)),
          );
          setListSaveMessage("List Updated!");
        })
        .catch((e) => {
          setError(e);
          setMessage(`Failed to update list ${listId}`);
        });
    } else {
      httpClient
        .post(`${urls.api}/lists?userId=${userId}`, { ...rest, userId }, config)
        .then((response) => {
          const { listId, createdAt, updatedAt } = response.data;
          setCurrentList({
            ...currentList,
            listId,
            userId,
            createdAt,
            updatedAt,
          });
          setListSaveMessage("List Created!");
        })
        .catch((e) => {
          setError(e);
          setMessage(`Failed to create list for user ${userId}`);
        });
    }
  };
  const handleListFork = (list) => {
    if (!userId) return;
    const { _id, listId, ...rest } = list;
    if (!listId) return;
    const forkedList = { ...rest, title: list.title + " fork" };
    httpClient
      .post(`${urls.api}/lists?userId=${userId}`, { ...forkedList }, config)
      .then((response) => {
        goToPage(`/list/${response.data.listId}`);
      })
      .catch((e) => {
        setError(e);
        setMessage(`Failed to fork list ${listId} for user ${userId}`);
      });
  };

  const handleToggleIsKillPointMode = () => {
    if (isKillPointMode) setCurrentKillPoints(0);
    setIsKillPointMode(!isKillPointMode);
  };

  const handleAddKillPoints = (points) => {
    setCurrentKillPoints(currentKillPoints + points);
  };

  const handleSetBattleForce = (battleForce) => {
    updateThenValidateList({ ...currentList, battleForce });
  };

  const handleSetBattleforceChoices = (choices) => {
    updateThenValidateList({ ...currentList, choices });
  };

  const unitProps = {
    handleAddUnit,
    handleAddCounterpart,
    handleRemoveCounterpart,
    handleEquipUpgrade,
    handleUnequipUpgrade,
    handleIncrementUnit,
    handleDecrementUnit,
    handleSetBattleForce,
    handleSetBattleforceChoices,
  };
  const battleProps = {
    handleAddBattle,
    handleRemoveBattle,
  };
  const commandProps = {
    handleAddCommand,
    handleRemoveCommand,
  };
  const listProps = {
    currentList,
    reorderUnits,
    isKillPointMode,
    currentKillPoints,
    loadList,
    handleClearList,
    handleChangeTitle,
    handleChangeMode,
    handleChangeNotes,
    handleListSave,
    handleListFork,
    handleMergeList,
    handleToggleIsKillPointMode,
    handleAddKillPoints,
    setCardSelectorToNextUpgradeSlot,
    isBattleforceChoicesOpen,
    setIsBattleforceChoicesOpen,
    isCustomClanChoicesOpen,
    setIsCustomClanChoicesOpen,
  };
  const modalProps = {
    handleOpenModal,
    handleCloseModal,
    modalContent,
    isModalOpen,
    handleCardZoom,
  };
  const viewProps = {
    width,
    cardPaneFilter,
    setCardPaneFilter,
    leftPaneWidth,
    rightPaneWidth,
    setLeftPaneWidth,
    setRightPaneWidth,
  };
  const messageProps = {
    listSaveMessage,
  };
  if (error) return <ErrorFallback error={error} message={message} />;
  if (status === "loading") return <LoadingWidget />;
  if (status === "idle") {
    return (
      <ListContext.Provider
        value={{
          userSettings,
          ...unitProps,
          ...commandProps,
          ...battleProps,
          ...listProps,
          ...modalProps,
          ...viewProps,
          ...messageProps,
          validationIssues,
          rankLimits,
        }}
      >
        {children}
      </ListContext.Provider>
    );
  }
}

export default ListContext;
