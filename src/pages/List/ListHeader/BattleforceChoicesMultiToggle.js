import * as React from "react";
import {
  Box,
  Button,
  Collapse,
  Paper,
  ToggleButton,
  ToggleButtonGroup,
  Typography,
} from "@mui/material";
import { ExpandMore as ExpandMoreIcon } from "@mui/icons-material";

export default function BattleforceChoicesMultiToggle({
  currentChoices,
  battleforceChoices,
  handleSetBattleforceChoices,
  maxChoices,
}) {
  const [choices, setChoices] = React.useState(() =>
    currentChoices ? currentChoices : [],
  );
  const [isDescriptionsOpen, setIsDescriptionsOpen] = React.useState(false);

  const activeChoices = battleforceChoices.filter((choice) =>
    choices.includes(choice.name),
  );

  const handleMakeChoices = (event, newChoices) => {
    if (newChoices.length <= maxChoices) {
      setChoices(newChoices);
      handleSetBattleforceChoices(newChoices);
    }
  };

  return (
    <Box
      sx={{
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        width: "100%",
        maxWidth: "calc(100vw - 32px)",
      }}
    >
      <ToggleButtonGroup
        value={choices}
        onChange={handleMakeChoices}
        sx={{
          display: "flex",
          flexWrap: "wrap",
          justifyContent: "center",
          maxWidth: "100%",
          gap: "2px",
        }}
      >
        {battleforceChoices.map((choice) => (
          <ToggleButton
            key={choice.name}
            value={choice.name}
            sx={(theme) => ({
              borderLeft: `1px solid ${theme.palette.divider} !important`,
            })}
          >
            {choice.name}
          </ToggleButton>
        ))}
      </ToggleButtonGroup>
      <Button
        size="small"
        aria-expanded={isDescriptionsOpen}
        aria-controls="choice-descriptions"
        onClick={() => setIsDescriptionsOpen(!isDescriptionsOpen)}
      >
        Descriptions
        <ExpandMoreIcon
          fontSize="small"
          style={{
            transform: isDescriptionsOpen ? "rotate(180deg)" : "rotate(0deg)",
            transition: "transform 150ms",
          }}
        />
      </Button>
      <Collapse
        id="choice-descriptions"
        in={isDescriptionsOpen}
        sx={{ width: "100%" }}
      >
        <Box
          sx={{
            width: "100%",
            maxWidth: "900px",
            margin: "0 auto",
            overflowWrap: "anywhere",
          }}
        >
          <Paper variant="outlined" sx={{ backgroundColor: "transparent" }}>
            <Box sx={{ padding: 2 }}>
              {activeChoices.length > 0 ? (
                activeChoices.map((choice) => (
                  <Box key={choice.name} sx={{ marginBottom: 2 }}>
                    <Typography variant="subtitle2">{choice.name}</Typography>
                    <Typography variant="body2" sx={{ whiteSpace: "pre-line" }}>
                      {choice.description.replace(/\. /g, ".\n")}
                    </Typography>
                  </Box>
                ))
              ) : (
                <Typography variant="body2" sx={{ color: "text.secondary" }}>
                  No choices selected.
                </Typography>
              )}
            </Box>
          </Paper>
        </Box>
      </Collapse>
    </Box>
  );
}
