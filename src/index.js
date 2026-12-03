import React from "react";
import { createRoot } from "react-dom/client";
import { BrowserRouter as Router } from "react-router-dom";
import { DataProvider } from "context/DataContext";
import App from "./App";
import * as serviceWorker from "./serviceWorker";
import { Auth0Provider } from "@auth0/auth0-react";
import auth from "constants/auth";
const { domain, clientID } = auth.v1;
const { returnTo } = auth.prod;

createRoot(document.getElementById("root")).render(
  <Router>
    <Auth0Provider
      domain={domain}
      clientId={clientID}
      authorizationParams={{
        redirect_uri: returnTo,
        audience: auth.v1.audience,
        scope: "openid profile email offline_access",
      }}
      cacheLocation="localstorage"
      useRefreshTokens
    >
      <DataProvider>
        <App />
      </DataProvider>
    </Auth0Provider>
  </Router>,
);

// If you want your app to work offline and load faster, you can change
// unregister() to register() below. Note this comes with some pitfalls.
// Learn more about service workers: https://bit.ly/CRA-PWA
serviceWorker.unregister();
