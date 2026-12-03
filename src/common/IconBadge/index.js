import Box from "@mui/material/Box";
import { Typography } from "@mui/material";
import ranks from "constants/ranks";
import upgradeTypes from "constants/upgradeTypes";

function IconBadge({ avatar, count = 1, upgradeType, rank, hidden }) {
  let alt = "";
  let src = "";
  if (upgradeType && upgradeType in upgradeTypes) {
    alt = upgradeType;
    src = upgradeTypes[upgradeType].icon;
  } else if (rank && rank in ranks) {
    alt = rank;
    src = ranks[rank].icon;
  }
  return (
    <Box sx={{ display: "flex", flexDirection: "row", marginLeft: "-10px" }}>
      <Box
        sx={{
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
        }}
      >
        <Box
          component="span"
          sx={{
            width: 22,
            height: 22,
            borderRadius: "50%",
            display: "inline-flex",
            alignItems: "center",
            justifyContent: "center",
            flexShrink: 0,
            left: 12,
            backgroundColor: "white",
            position: "relative",
            border: "1px solid #1e2125",
            visibility: count < 2 ? "hidden" : "visible",
          }}
        >
          <Typography
            variant="caption"
            sx={{
              color: "black",
              fontWeight: 700,
              lineHeight: 1,
            }}
          >
            {count}
          </Typography>
        </Box>
        {!hidden && (
          <Box
            component="span"
            sx={{
              width: 22,
              height: 22,
              borderRadius: "50%",
              display: "inline-flex",
              alignItems: "center",
              justifyContent: "center",
              flexShrink: 0,
              left: 12,
              top: 1,
              backgroundColor: "white",
              position: "relative",
              border: "1px solid #1e2125",
            }}
          >
            <Box
              component="img"
              alt={alt}
              src={src}
              sx={{ width: 20, height: 20 }}
            />
          </Box>
        )}
      </Box>
      {avatar}
    </Box>
  );
}

export default IconBadge;
