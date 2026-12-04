import React, { useContext } from 'react';
import { Grid, Chip } from '@mui/material';
import { Add as AddIcon } from '@mui/icons-material';
import CardIcon from 'common/CardIcon';
import cards from 'constants/cards';
import ListContext from 'context/ListContext';
import CommandCardChip from 'common/CommandCardChip';

const chipSize = 'medium';

function ListCommands() {
  const {
    currentList,
    setCardPaneFilter,
    handleCardZoom,
    handleRemoveCommand
  } = useContext(ListContext);
  const chipStyle = { marginRight: 4, marginBottom: 4 };
  return (
    <Grid
      container
      id="list-commands"
      direction="row"
      sx={{ justifyContent: "center" }}
    >
      {currentList.commandCards.length < 6 && (
        <Grid>
          <Chip
            size={chipSize}
            label="Command"
            icon={<AddIcon />}
            style={chipStyle}
            onClick={() => setCardPaneFilter({ action: 'COMMAND' })}
          />
        </Grid>
      )}
      {currentList.commandCards.map((cardId, commandIndex) => (
        <Grid key={cardId}>
          <CommandCardChip
            cardId={cardId}
            handleSwapCommand={() => setCardPaneFilter({ action: 'COMMAND' })}
            handleCardZoom={() => handleCardZoom(cardId)}
            handleRemoveCommand={() => handleRemoveCommand(commandIndex)}
          />
        </Grid>
      ))}
      <Grid>
        <Chip
          label="•••• Standing Orders"
          avatar={
            <CardIcon
              size="small"
              card={cards['aa']}
              handleClick={() => handleCardZoom('aa')}
            />
          }
          style={chipStyle}
        />
      </Grid>
    </Grid>
  );
};

export default ListCommands;
