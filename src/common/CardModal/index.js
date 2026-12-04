import React, { useContext, useState } from "react";
import {
  useMediaQuery,
  Dialog,
  DialogTitle,
  DialogContent,
  DialogContentText,
  DialogActions,
  Button,
  Accordion,
  AccordionDetails,
  AccordionSummary,
  Typography,
} from "@mui/material";
import { ExpandMore as ExpandMoreIcon } from "@mui/icons-material";
import { useTheme } from "@mui/material/styles";
import cards from "constants/cards";
import CommandCardChip from "common/CommandCardChip";
import { getCommandCardsForUnit } from "components/eligibleCardListGetter";
import DataContext from "context/DataContext";
import ImagePanel from "./ImagePanel";
import KeywordsPanel from "./KeywordsPanel";
import HistoryPanel from "./HistoryPanel";

function CommandCardsPanel({ commandCardIds, handleCardZoom }) {
  if (!commandCardIds.length) return null;

  const columnContainerStyles = {
    display: "flex",
    flexDirection: "column",
    padding: "0px 24px 24px",
  };

  return (
    <Accordion
      sx={{
        backgroundColor: "transparent",
        "&.Mui-expanded": { margin: 0 },
      }}
    >
      <AccordionSummary expandIcon={<ExpandMoreIcon />}>
        <Typography>Command Cards</Typography>
      </AccordionSummary>
      <AccordionDetails style={columnContainerStyles}>
        <div
          style={{
            display: "flex",
            flexFlow: "row wrap",
            justifyContent: "center",
          }}
        >
          {commandCardIds.map((commandCardId) => (
            <CommandCardChip
              key={commandCardId}
              cardId={commandCardId}
              handleSwapCommand={() => handleCardZoom(commandCardId)}
              handleCardZoom={() => handleCardZoom(commandCardId)}
            />
          ))}
        </div>
      </AccordionDetails>
    </Accordion>
  );
}

function CardModal({ id, isOpen, handleClose, handleCardZoom }) {
  const theme = useTheme();
  const { userSettings } = useContext(DataContext);
  const isFullscreen = useMediaQuery(theme.breakpoints.down("sm"));
  const [returnCardId, setReturnCardId] = useState();
  if (!id) return null;
  const card = cards[id];
  const commandCardIds =
    card.cardType === "unit" ? getCommandCardsForUnit(id) : [];
  const useOriginalCardImage =
    userSettings.useOriginalImages && card.cardType === "upgrade";
  const handleCommandCardZoom = (commandCardId) => {
    setReturnCardId(id);
    handleCardZoom(commandCardId);
  };
  const handleModalClose = () => {
    if (returnCardId) {
      const cardId = returnCardId;
      setReturnCardId();
      handleCardZoom(cardId);
      return;
    }
    handleClose();
  };

  return (
    <Dialog fullScreen={isFullscreen} open={isOpen} onClose={handleModalClose}>
      <DialogTitle style={{ padding: "16px 16px 0" }}>
        {card.cardName}
      </DialogTitle>
      {card.title && (
        <DialogContentText
          style={{ padding: "0 0 16px 32px", marginBottom: 0 }}
        >
          {card.title}
        </DialogContentText>
      )}
      <DialogContent style={{ padding: 8 }}>
        <ImagePanel
          card={card}
          originalCardImage={useOriginalCardImage}
          first={true}
        />
        <KeywordsPanel card={card} />
        <CommandCardsPanel
          commandCardIds={commandCardIds}
          handleCardZoom={handleCommandCardZoom}
        />
        {/* <WeaponsPanel weapons={card.weapons}/> */}
        {["unit", "battle"].includes(card.cardType) && (
          <ImagePanel card={card} extraCardImage={true} />
        )}
        {["upgrade"].includes(card.cardType) && (
          <ImagePanel card={card} originalCardImage={!useOriginalCardImage} />
        )}
        {card.history && <HistoryPanel history={card.history.reverse()} />}
      </DialogContent>
      {isFullscreen && (
        <DialogActions>
          <Button size="large" onClick={handleModalClose}>
            Go Back
          </Button>
        </DialogActions>
      )}
    </Dialog>
  );
}

export default CardModal;
