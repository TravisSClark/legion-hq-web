import React, { useContext } from "react";
import { Img } from "react-image";
import { Skeleton } from "@mui/material";
import { Box } from "@mui/material";
import cards from "constants/cards";
import DataContext from "context/DataContext";
import getCardImageSources from "common/cardImageSources";

const styles = {
  container: {
    marginRight: "4px",
    zIndex: 1,
    "&:hover": {
      transition: ".25s ease",
      cursor: "pointer",
      opacity: 0.75,
    },
  },
  unit: { width: 210, height: 150 },
  upgrade: { width: "auto", minWidth: 96, height: 150 },
  command: { width: 150, height: 210 },
  counterpart: { width: 210, height: 150 },
};

function CardImage({ id, handleClick }) {
  const card = cards[id];
  const cardStyle = styles[card.cardType] || styles.unit;
  const { userSettings } = useContext(DataContext);
  const imageSources = getCardImageSources(card, {
    originalCardImage:
      card.cardType === "upgrade" && userSettings.useOriginalImages,
  });

  return (
    <Box sx={styles.container}>
      <Img
        alt={card.cardName}
        src={imageSources}
        loader={<Skeleton variant="rectangular" sx={cardStyle} />}
        style={cardStyle}
        onClick={handleClick}
      />
    </Box>
  );
}

export default CardImage;
