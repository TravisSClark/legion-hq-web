import React, { useContext } from "react";
import {
  Container,
  Grid,
  Typography,
  FormControl,
  InputLabel,
  FormHelperText,
  Select,
  MenuItem,
  Fade,
  Button,
} from "@mui/material";
import { ArrowBack as ArrowBackIcon } from "@mui/icons-material";
import { useNavigate } from "react-router-dom";
import DataContext from "context/DataContext";
import settings from "constants/settings";

function SettingDropdown({
  id,
  name,
  description,
  value,
  options,
  handleClick,
}) {
  return (
    <FormControl variant="outlined">
      <InputLabel id={`${id}-label`}>{name}</InputLabel>
      <Select
        id={id}
        labelId={`${id}-label`}
        label={name}
        value={value}
        onChange={handleClick}
        style={{ minWidth: 200 }}
      >
        {options.map((option) => (
          <MenuItem key={option.key} value={option.key}>
            {option.name}
          </MenuItem>
        ))}
      </Select>
      <FormHelperText>{description}</FormHelperText>
    </FormControl>
  );
}

function Settings() {
  const { userSettings, setUserSettingsValue, lastLegionHqPage } =
    useContext(DataContext);
  const navigate = useNavigate();

  const handleBack = () => {
    const returnPath =
      lastLegionHqPage.startsWith("/") && !lastLegionHqPage.startsWith("//")
        ? lastLegionHqPage
        : "/";
    navigate(returnPath, { replace: true });
  };

  return (
    <Fade in={true}>
      <Container>
        <Button startIcon={<ArrowBackIcon />} onClick={handleBack}>
          Back
        </Button>
        <Grid
          container
          spacing={4}
          direction="column"
          sx={{ alignItems: "center" }}
        >
          <Grid>
            <Typography variant="h4">Settings</Typography>
          </Grid>
          {settings.list.map((setting) => (
            <Grid key={setting.key}>
              <SettingDropdown
                id={setting.key}
                name={setting.name}
                description={setting.description}
                value={userSettings[setting.key]}
                options={setting.values}
                handleClick={(event) => {
                  setUserSettingsValue(setting.key, event.target.value);
                }}
              />
            </Grid>
          ))}
        </Grid>
      </Container>
    </Fade>
  );
}

export default Settings;
