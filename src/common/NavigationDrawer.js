import React, { useContext } from "react";
import { useLocation } from "react-router-dom";
import { Img } from "react-image";
import {
  Accordion,
  AccordionDetails,
  AccordionSummary,
  SwipeableDrawer,
  Divider,
  List,
  ListItemButton,
  ListItemText,
  ListItemIcon,
  Typography,
} from "@mui/material";

import {
  ExpandMore,
  Add as AddIcon,
  Launch as LaunchIcon,
} from "@mui/icons-material";
import cards from "constants/cards";
import factions from "constants/factions";
import urls from "constants/urls";
import DataContext from "context/DataContext";
import { findFirstCardId } from "pages/Home/ListChip";
import crit2block from "assets/crit2block.png";
import patreon from "assets/PATREON_SYMBOL_1_BLACK_RGB.png";

const resources = [
  { text: "Legion Roller", url: "https://www.legionroller.com" },
  { text: "Jerry's Scoreboard", url: "https://www.legionscoreboard.com" },
  { text: "Longshanks", url: "https://legion.longshanks.org/" },
  { text: "Event Finder", url: "https://www.legionevents.app/" },
  {
    text: "AMG Legion Docs",
    url: "https://www.atomicmassgames.com/swlegiondocs/",
  },
];

function NavDrawerLink({ selected, icon, avatar, text, handleClick }) {
  return (
    <ListItemButton selected={selected} onClick={handleClick}>
      <ListItemIcon sx={{ mr: 1 }}>{avatar ? avatar : icon}</ListItemIcon>
      <ListItemText primary={text} />
    </ListItemButton>
  );
}

function NavigationDrawer() {
  const location = useLocation();
  const { pathname } = location;
  const {
    isDrawerOpen,
    routes,
    userLists,
    goToPage,
    setIsDrawerOpen,
    setIsNewList,
  } = useContext(DataContext);
  const listChips = {};
  Object.keys(factions).forEach((faction) => (listChips[faction] = []));
  if (userLists) {
    userLists.forEach((userList) => {
      if (userList.faction in listChips) {
        listChips[userList.faction].push(userList);
      }
    });
  }
  return (
    <SwipeableDrawer
      open={isDrawerOpen}
      onOpen={() => setIsDrawerOpen(true)}
      onClose={() => setIsDrawerOpen(false)}
    >
      <div style={{ width: "100%" }}>
        <ListItemButton
          onClick={() =>
            window.open(
              "https://www.youtube.com/@crit2block",
              "_blank",
              "noopener noreferrer",
            )
          }
        >
          <ListItemIcon>
            <img
              alt="Crit2Block Logo"
              src={crit2block}
              style={{ width: 48, height: 48 }}
            />
          </ListItemIcon>
        </ListItemButton>
        <Divider />
        <List dense={true}>
          <NavDrawerLink
            text="Home"
            selected={pathname === "/"}
            icon={routes["/"].icon}
            handleClick={() => {
              setIsDrawerOpen(false);
              goToPage("/");
            }}
          />
          <NavDrawerLink
            text="News"
            selected={pathname === "/news"}
            icon={routes["/news"].icon}
            handleClick={() => {
              setIsDrawerOpen(false);
              goToPage("/news");
            }}
          />
          <NavDrawerLink
            text="History"
            selected={pathname === "/history"}
            icon={routes["/history"].icon}
            handleClick={() => {
              setIsDrawerOpen(false);
              goToPage("/history");
            }}
          />
          <NavDrawerLink
            text="Lookup"
            selected={pathname === "/cards"}
            icon={routes["/cards"].icon}
            handleClick={() => {
              setIsDrawerOpen(false);
              goToPage("/cards");
            }}
          />
          <Accordion
            elevation={0}
            sx={{
              backgroundColor: "transparent",
              "&::before": { display: "none" },
              "&.Mui-expanded": { margin: 0 },
            }}
          >
            <AccordionSummary
              expandIcon={<ExpandMore />}
              sx={{
                minHeight: 48,
                "&.Mui-expanded": { minHeight: 48 },
                "& .MuiAccordionSummary-content.Mui-expanded": {
                  margin: "12px 0",
                },
              }}
            >
              <ListItemIcon sx={{ mr: 1 }}>
                <LaunchIcon />
              </ListItemIcon>
              <Typography component="span">Resources</Typography>
            </AccordionSummary>
            <AccordionDetails sx={{ p: 0 }}>
              <List dense sx={{ py: 0 }}>
                {resources.map(({ text, url }) => (
                  <ListItemButton
                    key={text}
                    component="a"
                    href={url}
                    target="_blank"
                    rel="noopener noreferrer"
                    onClick={() => setIsDrawerOpen(false)}
                  >
                    <ListItemText primary={text} />
                  </ListItemButton>
                ))}
              </List>
            </AccordionDetails>
          </Accordion>
        </List>
        <Divider />
        <List dense={true}>
          {Object.keys(factions).map((faction, index) => (
            <React.Fragment key={faction}>
              {index > 0 && <Divider />}
              <Accordion
                elevation={0}
                sx={{
                  backgroundColor: "transparent",
                  "&::before": { display: "none" },
                  "&.Mui-expanded": { margin: 0 },
                }}
              >
                <AccordionSummary
                  expandIcon={<ExpandMore />}
                  sx={{
                    minHeight: 48,
                    "&.Mui-expanded": { minHeight: 48 },
                    "& .MuiAccordionSummary-content.Mui-expanded": {
                      margin: "12px 0",
                    },
                  }}
                >
                  <ListItemIcon sx={{ mr: 1 }}>
                    {routes[`/list/${faction}`].icon}
                  </ListItemIcon>
                  <Typography component="span">
                    {faction[0].toUpperCase() + faction.slice(1)}
                  </Typography>
                </AccordionSummary>
                <AccordionDetails sx={{ p: 0 }}>
                  <List dense={true} sx={{ py: 0 }}>
                    <NavDrawerLink
                      text="New List"
                      selected={pathname === `/list/${faction}`}
                      icon={<AddIcon />}
                      handleClick={() => {
                        setIsDrawerOpen(false);
                        if (pathname === `/list/${faction}`) setIsNewList(true);
                        else goToPage(`/list/${faction}`);
                      }}
                    />
                    {listChips[`${faction}`].map((userList) => {
                      const card = cards[findFirstCardId(userList)];
                      return (
                        <NavDrawerLink
                          text={
                            userList.title.length > 32
                              ? `${userList.title}...`
                              : userList.title
                          }
                          selected={pathname === `/list/${userList.listId}`}
                          icon={undefined}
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
                          handleClick={() => {
                            setIsDrawerOpen(false);
                            goToPage(`/list/${userList.listId}`);
                          }}
                        />
                      );
                    })}
                  </List>
                </AccordionDetails>
              </Accordion>
            </React.Fragment>
          ))}
        </List>
        <Divider />
        <List dense={true}>
          {/* <NavDrawerLink
            text="Roller"
            selected={pathname === "/roller"}
            icon={routes["/roller"].icon}
            handleClick={() => {
              setIsDrawerOpen(false);
              goToPage("/roller");
            }}
          /> */}
          <ListItemButton
            onClick={() =>
              window.open(
                "https://www.buymeacoffee.com/legionhq",
                "_blank",
                "noopener noreferrer",
              )
            }
          >
            <ListItemIcon sx={{ mr: 1 }}>
              <img
                alt="Buy Me a Coffee"
                src="https://cdn.buymeacoffee.com/buttons/bmc-new-btn-logo.svg"
                style={{ width: 24, height: 24 }}
              />
            </ListItemIcon>
            <ListItemText primary="Buy Me a Coffee" />
          </ListItemButton>
          <ListItemButton
            onClick={() =>
              window.open(
                "https://patreon.com/LegionHQ2?utm_medium=unknown&utm_source=join_link&utm_campaign=creatorshare_creator&utm_content=copyLink",
                "_blank",
                "noopener noreferrer",
              )
            }
          >
            <ListItemIcon sx={{ mr: 1 }}>
              <img
                alt="Patreon"
                src={patreon}
                style={{ width: 24, height: 24 }}
              />
            </ListItemIcon>
            <ListItemText primary="Patreon" />
          </ListItemButton>
          <NavDrawerLink
            text="Info"
            selected={pathname === "/info"}
            icon={routes["/info"].icon}
            handleClick={() => {
              setIsDrawerOpen(false);
              goToPage("/info");
            }}
          />
        </List>
      </div>
    </SwipeableDrawer>
  );
}

export default NavigationDrawer;
