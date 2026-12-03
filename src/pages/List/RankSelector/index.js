import React, { useContext } from "react";
import Box from "@mui/material/Box";
import ListContext from "context/ListContext";
import ranks from "constants/ranks";
import { Badge, IconButton, Avatar } from "@mui/material";
import LargerTooltip from "common/LargerTooltip";

function RankSelector({ style }) {
  const { currentList, setCardPaneFilter, rankLimits } =
    useContext(ListContext);

  const { unitCounts, gametimeUnitCounts, rankIssues } = currentList;

  return (
    <Box sx={{ display: "flex", justifyContent: "center" }} style={style}>
      {Object.keys(rankLimits).map((rank) => {
        // commOp is a non-array, non-displayed rank limit
        if (!ranks[rank]) return null;

        let color = "primary";
        let badgeContent = unitCounts[rank];
        let toolTip = "Add a " + ranks[rank].name + " unit";

        // TODO rename this in cards.json at some point
        let rankName = rank === "special" ? "special forces" : rank;

        // TODO kludge since darksaber was making the 'buildsascorps' prompt show in warnings/rank headers
        if (
          unitCounts[rank] !== gametimeUnitCounts[rank] &&
          currentList.battleForce !== "Shadow Collective"
        ) {
          badgeContent += "(" + gametimeUnitCounts[rank] + ")";

          toolTip =
            rankName.toUpperCase() +
            " count during army building is " +
            unitCounts[rank] +
            ". ";
          toolTip +=
            rankName.toUpperCase() +
            " count during the game is (" +
            gametimeUnitCounts[rank] +
            ")";
        }

        if (rankIssues[rank] && rankIssues[rank].length > 0) {
          color = "error";
          toolTip = rankIssues[rank][0].text;
        }

        return (
          <LargerTooltip title={toolTip} key={rank}>
            <IconButton
              size="small"
              onClick={() =>
                setCardPaneFilter({
                  action: "UNIT",
                  rank: rank,
                })
              }
              style={{ marginRight: 10 }}
            >
              <Badge
                showZero
                max={100}
                color={color}
                badgeContent={badgeContent}
              >
                <Avatar
                  alt={rank}
                  src={ranks[rank].icon}
                  style={{ width: 32, height: 32 }}
                />
              </Badge>
            </IconButton>
          </LargerTooltip>
        );
      })}
    </Box>
  );
}

export default RankSelector;
