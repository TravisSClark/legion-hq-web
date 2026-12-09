import React from "react";
import { QRCodeSVG } from "qrcode.react";
import { useReactToPrint } from "react-to-print";
import { Chip, Menu, MenuItem } from "@mui/material";
import { Print as PrintIcon } from "@mui/icons-material";
import { generateTournamentText } from "components/printList";
import generateLink from "./generateLink";
import cards from "constants/cards";
import urls from "constants/urls";

const PRINT_PAGE_STYLE = `
  html, body {
    height: 100vh !important;
    margin: 0 !important;
    padding: 0 !important;
  }
`;

const PrintList = React.forwardRef((props, ref) => {
  const { currentList, showBattles = false, showCommands = false } = props;

  const listLink = generateLink(currentList);
  const units = [];
  let printingUnits = true;
  const commands = [];
  let printingCommands = false;
  const battles = [];
  let printingBattles = false;
  const lines = generateTournamentText(currentList, false).split("\n");
  for (let i = 0; i < lines.length; i++) {
    const line = lines[i];
    if (printingUnits) units.push(line);
    else if (printingCommands) commands.push(line);
    else if (printingBattles) battles.push(line);
    if (line === "") {
      if (printingUnits) {
        printingUnits = false;
        printingCommands = true;
      } else if (printingCommands) {
        printingCommands = false;
        printingBattles = true;
      }
    }
  }

  const unitLines = [];
  units.forEach((line, i) => {
    if (i === 0)
      unitLines.push(
        <div key={`${line}_${i}`} style={{ fontSize: 24 }}>
          {line}
        </div>,
      );
    else if (line.includes("- "))
      unitLines.push(<div key={`${line}_${i}`}>{line}</div>);
    else
      unitLines.push(
        <div key={`${line}_${i}`} style={{ marginTop: 6 }}>
          {line}
        </div>,
      );
  });

  return (
    <div
      ref={ref}
      style={{
        minHeight: "100vh",
        display: "flex",
        flexFlow: "row nowrap",
        justifyContent: "space-evenly",
        color: "black",
      }}
    >
      <div>{unitLines}</div>
      <div
        style={{
          display: "flex",
          flexFlow: "column nowrap",
          justifyContent: "space-between",
        }}
      >
        {showCommands && (
          <div>
            {commands.map((line, i) => {
              if (line.includes("Commands:")) {
                return <b key="commands header">Command Hand</b>;
              }
              return <div key={`${line}_${i}`}>{line}</div>;
            })}
          </div>
        )}

        <div style={{ marginTop: 4 }} />
        {showBattles && (
          <div>
            {battles.map((line, i) => {
              if (line.includes("Battle Deck")) {
                return <b key="battle deck header">Battle Deck</b>;
              }
              return <div key={`${line}_${i}`}>{line}</div>;
            })}
          </div>
        )}
        <QRCodeSVG size={147} value={listLink} />
      </div>
    </div>
  );
});

// TODO: Get upgrade images, commands, and battle cards print working
const PrintListImages = React.forwardRef((props, ref) => {
  const { currentList } = props;
  const units = [];
  const commands = [];
  const primaryMaps = [];
  const primaryCards = [];
  const secondaries = [];
  const advantages = [];

  currentList.units.forEach((unit, i) => {
    const card = cards[unit.unitId];
    const unitImage = `${urls.cdn}/${card.cardType}Cards/${card.imageName}`;
    units.push(
      <img
        alt={card.cardName}
        src={unitImage}
        style={{ height: "200px", width: "auto" }}
      />,
    );
    unit.upgradesEquipped.forEach((upgradeId, i) => {
      if (!upgradeId) return;
      const upgradeCard = cards[upgradeId];
      // Need to actually use this somewhere
      const upgradeImage = `${urls.cdn}/${upgradeCard.cardType}Cards/${upgradeCard.imageName}`;
      units.push(
        <img
          alt={upgradeCard.cardName}
          src={upgradeImage}
          style={{ height: "200px", width: "auto" }}
        />,
      );
    });
    units.push(<div></div>);
    if (unit.counterpart) {
      if (!unit.counterpart.counterpartId) return;
      const counterpartCard = cards[unit.counterpart.counterpartId];
      // Need to actually use this somewhere
      const counterpartImage = `${urls.cdn}/${counterpartCard.cardType}Cards/${counterpartCard.imageName}`;
      units.push(
        <div>
          <img
            alt={counterpartCard.cardName}
            src={counterpartImage}
            style={{ height: "200px", width: "auto" }}
          />
        </div>,
      );
    }
  });
  currentList.commandCards.forEach((commandId, i) => {
    const commandCard = cards[commandId];
    const commandImage = `${urls.cdn}/${commandCard.cardType}Cards/${commandCard.imageName}`;
    commands.push(
      <img
        alt={commandCard.cardName}
        src={commandImage}
        style={{ height: "280px", width: "auto" }}
      />,
    );
  });
  currentList.primaryCards.forEach((primaryId, i) => {
    const primaryCard = cards[primaryId];
    const primaryMapImage = `${urls.cdn}/${primaryCard.cardType}Cards/extra-${primaryCard.imageName}`;
    primaryMaps.push(
      <img
        alt={primaryCard.cardName}
        src={primaryMapImage}
        style={{ height: "200px", width: "auto" }}
      />,
    );
    const primaryCardImage = `${urls.cdn}/${primaryCard.cardType}Cards/card-${primaryCard.imageName}`;
    primaryCards.push(
      <img
        alt={primaryCard.cardName}
        src={primaryCardImage}
        style={{ height: "280px", width: "auto" }}
      />,
    );
  });
  currentList.secondaryCards.forEach((secondaryId, i) => {
    const secondaryCard = cards[secondaryId];
    const secondaryImage = `${urls.cdn}/${secondaryCard.cardType}Cards/${secondaryCard.imageName}`;
    secondaries.push(
      <img
        alt={secondaryCard.cardName}
        src={secondaryImage}
        style={{ height: "280px", width: "auto" }}
      />,
    );
  });
  currentList.advantageCards.forEach((advantageId, i) => {
    const advantageCard = cards[advantageId];
    const advantageImage = `${urls.cdn}/${advantageCard.cardType}Cards/${advantageCard.imageName}`;
    advantages.push(
      <img
        alt={advantageCard.cardName}
        src={advantageImage}
        style={{ height: "280px", width: "auto" }}
      />,
    );
  });
  // Need to do something similar as above for commands and battle cards

  return (
    <div
      ref={ref}
      style={{
        minHeight: "100vh",
        display: "flex",
        flexFlow: "row wrap",
        justifyContent: "space-evenly",
      }}
    >
      <div style={{ pageBreakAfter: "always" }}>{units}</div>
      <div style={{ pageBreakAfter: "always" }}>{commands}</div>
      <div>{primaryMaps}</div>
      <div>{primaryCards}</div>
      <div>{secondaries}</div>
      <div>{advantages}</div>
    </div>
  );
});

function PrintExportButton({ currentList }) {
  const componentRef = React.useRef();
  const componentRefNoBattlesCommands = React.useRef();
  const componentRefBattlesButNoCommands = React.useRef();
  const componentRefImages = React.useRef();
  const [anchorEl, setAnchorEl] = React.useState(null);

  const handlePrintMenuOpen = (event) => setAnchorEl(event.currentTarget);
  const handlePrintMenuClose = () => setAnchorEl(null);
  const handlePrint = useReactToPrint({
    contentRef: componentRef,
    pageStyle: PRINT_PAGE_STYLE,
    preserveAfterPrint: true,
  });
  const handlePrintNoBattlesCommands = useReactToPrint({
    contentRef: componentRefNoBattlesCommands,
    pageStyle: PRINT_PAGE_STYLE,
    preserveAfterPrint: true,
  });
  const handlePrintBattlesButNoCommands = useReactToPrint({
    contentRef: componentRefBattlesButNoCommands,
    pageStyle: PRINT_PAGE_STYLE,
    preserveAfterPrint: true,
  });
  const handlePrintListImages = useReactToPrint({
    contentRef: componentRefImages,
    pageStyle: PRINT_PAGE_STYLE,
    preserveAfterPrint: true,
  });

  return (
    <React.Fragment>
      <Menu
        keepMounted
        anchorEl={anchorEl}
        open={Boolean(anchorEl)}
        onClose={handlePrintMenuClose}
      >
        <MenuItem
          onClick={() => {
            handlePrintListImages();
            handlePrintMenuClose();
          }}
        >
          Print Card Images
        </MenuItem>
        <MenuItem
          onClick={() => {
            handlePrint();
            handlePrintMenuClose();
          }}
        >
          With Battle/Command Cards
        </MenuItem>
        <MenuItem
          onClick={() => {
            handlePrintNoBattlesCommands();
            handlePrintMenuClose();
          }}
        >
          Without Battle/Command Cards
        </MenuItem>
        <MenuItem
          onClick={() => {
            handlePrintBattlesButNoCommands();
            handlePrintMenuClose();
          }}
        >
          With Battle Cards & Without Command Cards
        </MenuItem>
      </Menu>
      <Chip
        clickable
        variant="outlined"
        label="Print List"
        icon={<PrintIcon />}
        style={{ marginRight: 4, marginBottom: 4 }}
        onClick={handlePrintMenuOpen}
      />
      <div
        style={{
          position: "fixed",
          left: -100000,
          top: 0,
          width: "8.5in",
          pointerEvents: "none",
        }}
      >
        <PrintList
          showBattles={true}
          showCommands={true}
          ref={componentRef}
          currentList={currentList}
          key="default"
        />
        <PrintList
          showBattles={false}
          showCommands={false}
          ref={componentRefNoBattlesCommands}
          currentList={currentList}
          key="noBC"
        />
        <PrintList
          showBattles={true}
          showCommands={false}
          ref={componentRefBattlesButNoCommands}
          currentList={currentList}
          key="noB"
        />
        <PrintListImages ref={componentRefImages} currentList={currentList} />
      </div>
    </React.Fragment>
  );
}

export default PrintExportButton;
