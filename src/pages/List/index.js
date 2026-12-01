import React from "react";
import { useMediaQuery } from "@mui/material";
import { ListProvider } from "context/ListContext";
import { ErrorBoundary } from "react-error-boundary";
import ErrorFallback from "common/ErrorFallback";
import ListLayout from "./ListLayout";

function MainListPage({ slug, listHash }) {
  const isMobile = useMediaQuery((theme) => theme.breakpoints.down("md"), {
    noSsr: true,
  });
  const width = isMobile ? "xs" : "md";

  return (
    <ListProvider width={width} slug={slug} listHash={listHash}>
      <ErrorBoundary FallbackComponent={ErrorFallback}>
        <ListLayout />
      </ErrorBoundary>
    </ListProvider>
  );
}

export default MainListPage;
