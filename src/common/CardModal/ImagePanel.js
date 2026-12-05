import React from "react";
import { Img } from "react-image";
import {
  Typography,
  Accordion,
  AccordionSummary,
  AccordionDetails,
} from "@mui/material";
import { ExpandMore as ExpandMoreIcon } from "@mui/icons-material";
import getCardImageSources from "common/cardImageSources";
import UpgradeBar from "../UpgradeBar";
import { PointsChip } from "../CardChip";

function ImagePanel({
  card,
  extraCardImage = false,
  originalCardImage = false,
  first = false,
}) {
  if (!card) return null;
  const { cardType } = card;
  let label = "";
  if (extraCardImage) {
    if (cardType === "battle") {
      label = "Map";
    } else {
      label = "Card Back";
    }
  } else if (originalCardImage) {
    label = "Original Card Image";
  } else {
    label = "Card Image";
  }
  return (
    <React.Fragment>
      <Accordion
        defaultExpanded={!extraCardImage && first}
        sx={{
          backgroundColor: "transparent",
          "&.Mui-expanded": { margin: 0 },
        }}
      >
        <AccordionSummary expandIcon={<ExpandMoreIcon />}>
          <Typography>{label}</Typography>
        </AccordionSummary>
        <AccordionDetails style={{ padding: "0px 24px 24px" }}>
          <div>
            <Img
              src={getCardImageSources(card, {
                extraCardImage,
                originalCardImage,
              })}
              style={{ width: "100%" }}
            />
            {!extraCardImage && (
              <div
                style={{
                  display: "flex",
                  flexDirection: "row",
                  justifyContent: "space-between",
                }}
              >
                {(card.cost || card.cost === 0) && (
                  <PointsChip value={card.cost} />
                )}
                <UpgradeBar upgradeBar={card.upgradeBar} />
              </div>
            )}
          </div>
        </AccordionDetails>
      </Accordion>
    </React.Fragment>
  );
}

export default ImagePanel;
