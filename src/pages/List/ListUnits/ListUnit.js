import React, { useContext } from "react";
import Box from "@mui/material/Box";
import UnitAvatar from "common/UnitAvatar";
import CardName from "common/CardName";
import UnitPoints from "common/UnitPoints";
import UnitActions from "./UnitActions";
import UnitUpgrades from "./UnitUpgrades";
import UnitContext from "context/UnitContext";
import ListContext from "context/ListContext";

// const useStyles = makeStyles((theme) => ({
//   unitRow: {
//     display: "flex",
//     flexFlow: "row nowrap",
//     borderTop: "1px solid rgba(255,255,255,0.12)",
//   },
//   unitColumn: { display: "flex", flexFlow: "column nowrap" },
//   leftCell: { marginRight: 4 },
//   counterpart: { marginLeft: 20 },
//   middleCell: {
//     flex: 1,
//     marginRight: 2,
//     display: "flex",
//     flexFlow: "column nowrap",
//     overflowX: "auto",
//     overflowY: "hidden",
//   },
//   rightCell: {
//     display: "flex",
//     flexFlow: "column nowrap",
//     alignItems: "center",
//     borderLeft: "1px solid rgba(255,255,255,0.12)",
//   },
// }));

function ListUnit({ counterpartUnit, addCounterpartHandler }) {
  const { unit, unitIndex, unitCard } = useContext(UnitContext);
  const { handleCardZoom } = useContext(ListContext);

  const highestUnitError = unit.validationIssues
    ? unit.validationIssues.reduce((hi, i) => {
        return i.level > hi ? i.level : hi;
      }, 0)
    : 0;

  let bgColor = "transparent";
  if (highestUnitError === 2) {
    bgColor = "#6e1303";
  } else if (highestUnitError === 1) {
    bgColor = "#550";
  }

  return (
    <Box
      sx={{
        display: "flex",
        flexFlow: "column nowrap",
        backgroundColor: bgColor,
        borderRadius: "10px",
      }}
    >
      <Box
        sx={{
          display: "flex",
          flexFlow: "row nowrap",
          borderTop: "1px solid rgba(255,255,255,0.12)",
        }}
      >
        <Box sx={{ marginRight: "4px" }}>
          <UnitAvatar
            key="avatar"
            id={unitCard.id}
            count={unit.count}
            handleClick={() => handleCardZoom(unit.unitId)}
          />
        </Box>
        <Box
          sx={{
            flex: 1,
            marginRight: "2px",
            display: "flex",
            flexFlow: "column nowrap",
            overflowX: "auto",
            overflowY: "hidden",
          }}
        >
          <CardName key="name" id={unitCard.id} />
          <UnitUpgrades
            key="upgrades"
            counterpartId={unitCard.counterpartId}
            addCounterpartHandler={addCounterpartHandler}
          />
        </Box>
        <Box
          sx={{
            display: "flex",
            flexFlow: "column nowrap",
            alignItems: "center",
            borderLeft: "1px solid rgba(255,255,255,0.12)",
          }}
        >
          <UnitPoints key="points" unit={unit} />
          <UnitActions unit={unit} unitIndex={unitIndex} />
        </Box>
      </Box>
      {counterpartUnit}
    </Box>
  );
}

export default ListUnit;
