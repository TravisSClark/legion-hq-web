import React, { useContext } from "react";
import {
  AppBar,
  Toolbar,
  IconButton,
  Box,
  Menu,
  MenuItem,
} from "@mui/material";
import {
  Menu as MenuIcon,
  Settings as SettingsIcon,
} from "@mui/icons-material";
import { NavLink } from "react-router-dom";
import DataContext from "context/DataContext";
import lhqLogoLight from "assets/lhqLogoLight.svg";
import lhqLogoDark from "assets/lhqLogoDark.svg";

function DefaultBar() {
  const {
    userSettings,
    setIsDrawerOpen,
    goToPage,
    isLoginDisabled,
    loginButtonText,
    loginHandler,
  } = useContext(DataContext);
  const [menuAnchor, setMenuAnchor] = React.useState(null);

  return (
    <Toolbar variant="dense">
      <IconButton
        color="inherit"
        edge="start"
        sx={{ marginRight: 2 }}
        onClick={() => setIsDrawerOpen(true)}
      >
        <MenuIcon />
      </IconButton>
      <NavLink to="/">
        <img
          alt="Legion HQ 2 Logo"
          src={userSettings.themeColor === "light" ? lhqLogoLight : lhqLogoDark}
          style={{ height: 35 }}
        />
      </NavLink>
      <Box sx={{ flexGrow: 1 }} />
      <IconButton
        aria-label="Open account and settings menu"
        aria-controls={menuAnchor ? "account-settings-menu" : undefined}
        aria-haspopup="true"
        onClick={(event) => setMenuAnchor(event.currentTarget)}
      >
        <SettingsIcon />
      </IconButton>
      <Menu
        id="account-settings-menu"
        anchorEl={menuAnchor}
        open={Boolean(menuAnchor)}
        onClose={() => setMenuAnchor(null)}
        anchorOrigin={{ vertical: "bottom", horizontal: "right" }}
        transformOrigin={{ vertical: "top", horizontal: "right" }}
      >
        <MenuItem
          disabled={isLoginDisabled}
          onClick={() => {
            setMenuAnchor(null);
            loginHandler();
          }}
        >
          {loginButtonText}
        </MenuItem>
        <MenuItem
          onClick={() => {
            setMenuAnchor(null);
            goToPage("/settings");
          }}
        >
          Settings
        </MenuItem>
      </Menu>
      {/* {false && (
        <div className={classes.search}>
          <div className={classes.searchIcon}>
            <SearchIcon />
          </div>
          <InputBase
            placeholder="Search..."
            classes={{
              root: classes.inputRoot,
              input: classes.inputInput,
            }}
          />
        </div>
      )} */}
    </Toolbar>
  );
}

function ActionBar(props) {
  return (
    <Box sx={{ flexGrow: 1 }}>
      <AppBar position="fixed" color="secondary">
        <DefaultBar />
      </AppBar>
      <div style={{ height: 55 }} />
    </Box>
  );
}

export default ActionBar;
