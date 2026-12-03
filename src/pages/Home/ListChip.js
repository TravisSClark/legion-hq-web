import React from "react";
import { Img } from "react-image";
import { Chip, Typography, Badge, Menu, MenuItem } from "@mui/material";
import { ThemeProvider } from "@mui/material/styles";
import { createTheme } from "@mui/material/styles";
import DataContext from "context/DataContext";
import urls from "constants/urls";
import factions from "constants/factions";
import cards from "constants/cards";

export function findFirstCardId(list) {
  for (let i = 0; i < list.units.length; i++) {
    const card = cards[list.units[i].unitId];
    if (card) return card.id;
  }
  return undefined;
}

function ListChip({ userList, deleteUserList }) {
  const { goToPage } = React.useContext(DataContext);
  const [anchorEl, setAnchorEl] = React.useState();
  const handleOpenDeleteMenu = (event) => setAnchorEl(event.currentTarget);
  const handleCloseDeleteMenu = () => setAnchorEl(null);
  if (userList.faction in factions) {
    const factionTheme = createTheme({
      palette: {
        primary: { main: factions[userList.faction].primaryColor },
        secondary: { main: factions[userList.faction].secondaryColor },
      },
    });
    const card = cards[findFirstCardId(userList)];
    return (
      <React.Fragment>
        <ThemeProvider theme={factionTheme}>
          <Badge max={10000} color="secondary">
            <Chip
              clickable
              color="primary"
              style={{ margin: "0 5 5 0" }}
              avatar={
                card ? (
                  <Img
                    alt={card.cardName}
                    src={`${urls.cdn}/unitIcons/${card.imageName}`}
                    style={{
                      marginLeft: 0,
                      width: 44,
                      height: 32,
                      borderRadius: 20,
                    }}
                  />
                ) : undefined
              }
              label={
                <Typography
                  variant="subtitle1"
                  sx={{ maxWidth: 320, overflowWrap: "anywhere" }}
                >
                  {userList.title.length > 20
                    ? `${userList.title.slice(0, 20)}...`
                    : userList.title}
                </Typography>
              }
              onClick={() => goToPage(`/list/${userList.listId}`)}
              onDelete={handleOpenDeleteMenu}
            />
          </Badge>
        </ThemeProvider>
        <Menu
          anchorEl={anchorEl}
          open={Boolean(anchorEl)}
          onClose={handleCloseDeleteMenu}
        >
          <Typography variant="caption" style={{ padding: "0 16px" }}>
            Delete {userList.title}?
          </Typography>
          <MenuItem
            onClick={() => {
              handleCloseDeleteMenu();
              deleteUserList(userList.listId);
            }}
          >
            Yes
          </MenuItem>
          <MenuItem onClick={handleCloseDeleteMenu}>No</MenuItem>
        </Menu>
      </React.Fragment>
    );
  } else return <div />;
}

export default ListChip;
