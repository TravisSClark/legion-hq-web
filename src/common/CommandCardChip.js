import React from "react";
import { Button, Chip } from "@mui/material";
import CardIcon from "common/CardIcon";
import cards from "constants/cards";

function getNumPips(card) {
  if (card.cardSubtype === "1") return "•";
  if (card.cardSubtype === "2") return "••";
  if (card.cardSubtype === "3") return "•••";
  return "";
}

function CommandCardChip({
  cardId,
  handleSwapCommand,
  handleCardZoom,
  handleRemoveCommand,
}) {
  const card = cards[cardId];

  return (
    <Chip
      label={
        <div style={{ display: "flex", alignItems: "center" }}>
          <Button
            disableRipple
            size="small"
            onClick={handleSwapCommand}
            style={{ textTransform: "none" }}
          >
            {`${getNumPips(card)} ${card.cardName}`}
          </Button>
        </div>
      }
      avatar={
        <CardIcon
          size="small"
          card={card}
          handleClick={handleCardZoom}
        />
      }
      style={{ marginRight: 4, marginBottom: 4 }}
      onDelete={handleRemoveCommand}
    />
  );
}

export default CommandCardChip;
