import { Img } from "react-image";
import { Skeleton } from "@mui/material";
import urls from "constants/urls";
import upgradeTypes from "constants/upgradeTypes";

const sizeStyles = {
  large: { width: 62.5, height: 50 },
  medium: { width: 50, height: 40 },
  small: { width: 40, height: 32 },
};

function CardIcon({ size = "large", handleClick, card }) {
  const placeholder = (
    <Skeleton
      variant="rectangular"
      sx={{ ...sizeStyles[size], borderRadius: "25px" }}
    />
  );
  let altSrc = "";
  if (card.cardType === "upgrade") altSrc = upgradeTypes[card.cardSubtype].icon;
  return (
    <Img
      decode={false}
      alt={card.cardName}
      src={[
        `${urls.cdn}/${card.cardType}Icons/${card.imageName}`,
        altSrc,
      ].filter(Boolean)}
      style={{
        ...sizeStyles[size],
        objectFit: "cover",
        marginLeft: 0,
        borderRadius: 25,
        cursor: handleClick !== undefined ? "pointer" : undefined,
      }}
      loader={placeholder}
      onClick={handleClick}
    />
  );
}

export default CardIcon;
