import React, { useState } from "react";
import mergeImages from "merge-images";
import domtoimage from "dom-to-image-more";
import { Grid, Typography } from "@mui/material";

function ListImage() {
  const [isLoadingImage, setIsLoadingImage] = useState(true);
  const [headerSrc, setHeaderSrc] = useState();
  const [unitsSrc, setUnitsSrc] = useState();
  const [commandsSrc, setCommandsSrc] = useState();
  const [objectivesSrc, setObjectivesSrc] = useState();
  const [combinedSrc, setCombinedSrc] = useState();

  const options = {
    cacheBust: true,
    style: {
      font: "small-caps bold 24px/1 sans-serif",
    },
  };

  const listHeader = document.getElementById("list-header");
  domtoimage.toPng(listHeader, options).then((src) => setHeaderSrc(src));
  const listUnits = document.getElementById("list-units");
  domtoimage.toPng(listUnits, options).then((src) => setUnitsSrc(src));
  const listCommands = document.getElementById("list-commands");
  domtoimage.toPng(listCommands, options).then((src) => setCommandsSrc(src));
  const listObjectives = document.getElementById("list-objectives");
  domtoimage
    .toPng(listObjectives, options)
    .then((src) => setObjectivesSrc(src));
  if (headerSrc && unitsSrc && commandsSrc && objectivesSrc && isLoadingImage) {
    setIsLoadingImage(false);
    mergeImages([{ src: unitsSrc }]).then((src) => setCombinedSrc(src));
  }

  return (
    <Grid container direction="column" sx={{ justifyContent: "center" }}>
      {isLoadingImage ? (
        <Grid>
          <Typography>Loading...</Typography>
        </Grid>
      ) : (
        <Grid>
          <img alt="units" src={combinedSrc} />
        </Grid>
      )}
    </Grid>
  );
}

export default ListImage;
