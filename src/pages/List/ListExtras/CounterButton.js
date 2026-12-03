import { useContext, useState } from "react";
import { Button, ButtonGroup, TextField } from "@mui/material";
import { Add as AddIcon, Remove as RemoveIcon } from "@mui/icons-material";
import ListContext from "context/ListContext";

function CounterButton({ label }) {
  const buttonLabel = label.toLowerCase();
  const { currentList } = useContext(ListContext);
  currentList[buttonLabel] = !isNaN(+currentList[buttonLabel])
    ? +currentList[buttonLabel]
    : 0;
  const [count, setCount] = useState(currentList[buttonLabel]);
  const handleChange = (event) => {
    setCount(Math.max(Number(event.target.value), 0));
    currentList[buttonLabel] = Math.max(Number(event.target.value), 0);
  };
  return (
    <ButtonGroup
      variant="outlined"
      sx={(theme) => ({
        "& .MuiButtonGroup-grouped": {
          borderColor:
            theme.palette.mode === "light"
              ? "rgba(0, 0, 0, 0.23)"
              : "rgba(255, 255, 255, 0.23)",
        },
      })}
      style={{ margin: 5 }}
    >
      <Button
        aria-label="reduce"
        onClick={() => {
          setCount(Math.max(count - 1, 0));
          currentList[buttonLabel] = Math.max(count - 1, 0);
        }}
        size="small"
      >
        <RemoveIcon fontSize="small" />
      </Button>
      <TextField
        label={label}
        variant="outlined"
        onChange={handleChange}
        value={count}
        style={{ width: 70 }}
      />
      <Button
        aria-label="increase"
        size="small"
        onClick={() => {
          setCount(count + 1);
          currentList[buttonLabel] = count + 1;
        }}
      >
        <AddIcon fontSize="small" />
      </Button>
    </ButtonGroup>
  );
}

export default CounterButton;
