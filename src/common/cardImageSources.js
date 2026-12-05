import urls from "constants/urls";

function getCardImageSources(
  card,
  { extraCardImage = false, originalCardImage = false } = {},
) {
  const baseUrl = `${urls.cdn}/${card.cardType}Cards/`;
  const prefix = extraCardImage
    ? "extra-"
    : originalCardImage
      ? "original-"
      : "";
  const primaryImage = `${baseUrl}${prefix}${card.imageName}`;

  if (extraCardImage) return primaryImage;
  if (originalCardImage) {
    return [primaryImage, `${baseUrl}${card.imageName}`];
  }
  if (card.cardType === "upgrade") {
    return [primaryImage, `${baseUrl}original-${card.imageName}`];
  }

  return primaryImage;
}

export default getCardImageSources;
