import React from "react";
import {
  Accordion,
  AccordionDetails,
  AccordionSummary,
  Divider,
  Link,
  List,
  ListItem,
  Typography,
} from "@mui/material";
import { ExpandMore as ExpandMoreIcon } from "@mui/icons-material";
import cards from "constants/cards";
import CardModal from "common/CardModal";
import { getTtsName } from "components/printList";

function getHistoryByDate() {
  const historyByDate = new Map();

  Object.entries(cards).forEach(([cardId, card]) => {
    (card.history || []).forEach(({ date, description }) => {
      if (!historyByDate.has(date)) historyByDate.set(date, new Map());
      const historyByType = historyByDate.get(date);
      if (!historyByType.has(card.cardType)) {
        historyByType.set(card.cardType, []);
      }
      historyByType.get(card.cardType).push({
        cardId,
        ttsName: getTtsName(card),
        description,
      });
    });
  });

  return Array.from(historyByDate, ([date, historyByType]) => ({
    date,
    cardTypes: Array.from(historyByType, ([cardType, changes]) => ({
      cardType,
      changes: changes.sort(
        (a, b) =>
          a.ttsName.localeCompare(b.ttsName) ||
          a.description.localeCompare(b.description),
      ),
    })).sort((a, b) => a.cardType.localeCompare(b.cardType)),
  })).sort((a, b) => new Date(b.date) - new Date(a.date));
}

const historyByDate = getHistoryByDate();

function History() {
  const [selectedCardId, setSelectedCardId] = React.useState();
  const [isCardModalOpen, setIsCardModalOpen] = React.useState(false);

  const handleCardZoom = (cardId) => {
    setSelectedCardId(cardId);
    setIsCardModalOpen(true);
  };

  const handleCloseCardModal = () => {
    setSelectedCardId();
    setIsCardModalOpen(false);
  };

  return (
    <div
      style={{
        display: "flex",
        flexFlow: "column nowrap",
        alignItems: "stretch",
        padding: "8px 32px",
      }}
    >
      <Typography variant="h4" style={{ marginBottom: 8 }}>
        History
      </Typography>
      <CardModal
        id={selectedCardId}
        isOpen={isCardModalOpen}
        handleClose={handleCloseCardModal}
        handleCardZoom={handleCardZoom}
      />
      {historyByDate.map(({ date, cardTypes }) => (
        <Accordion key={date} disableGutters elevation={0}>
          <AccordionSummary expandIcon={<ExpandMoreIcon />}>
            <Typography variant="h6">{date}</Typography>
          </AccordionSummary>
          <AccordionDetails sx={{ px: 0 }}>
            {cardTypes.map(({ cardType, changes }) => (
              <Accordion
                key={`${date}_${cardType}`}
                disableGutters
                elevation={0}
              >
                <AccordionSummary expandIcon={<ExpandMoreIcon />}>
                  <Typography variant="subtitle1">
                    {cardType[0].toUpperCase() + cardType.slice(1)}
                  </Typography>
                </AccordionSummary>
                <AccordionDetails sx={{ px: 0 }}>
                  <List dense disablePadding>
                    {changes.map((change, index) => (
                      <React.Fragment
                        key={`${change.cardId}_${change.description}_${index}`}
                      >
                        {index > 0 && <Divider component="li" />}
                        <ListItem
                          disableGutters
                          alignItems="flex-start"
                          sx={{
                            display: "grid",
                            gridTemplateColumns: "30% 1fr",
                            columnGap: 1,
                          }}
                        >
                          <Link
                            component="button"
                            underline="hover"
                            onClick={() => handleCardZoom(change.cardId)}
                            sx={{ textAlign: "left" }}
                          >
                            {change.ttsName}
                          </Link>
                          <Typography variant="body2">
                            {change.description}
                          </Typography>
                        </ListItem>
                      </React.Fragment>
                    ))}
                  </List>
                </AccordionDetails>
              </Accordion>
            ))}
          </AccordionDetails>
        </Accordion>
      ))}
    </div>
  );
}

export default History;
