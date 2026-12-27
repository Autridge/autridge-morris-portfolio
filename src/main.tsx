import React from "react";
import ReactDOM from "react-dom/client";
import { datadogRum } from "@datadog/browser-rum";
import { reactPlugin } from "@datadog/browser-rum-react";
import "@fontsource/aileron/300.css";
import "@fontsource/aileron/400.css";
import "@fontsource/aileron/600.css";
import "@fontsource/aileron/700.css";
import "@fontsource/fragment-mono/400.css";
import "./styles/tokens.css";
import "./styles/global.css";
import "./styles/glass.css";
import "./styles/motion.css";
import { App } from "./App";

datadogRum.init({
  applicationId: "b4e2bef7-1644-452c-848b-71a73d62c3c3",
  clientToken: "pub906c3e1b3ac97bb45ccc894c717e628d",
  remoteConfiguration: {
    id: "fd75a88c-0c06-4cb8-9262-b7904da777b4",
  },
  site: "datadoghq.com",
  service: "autridge-morris-portfolio",
  env: import.meta.env.MODE,
  version: "1.0.0",
  sessionSampleRate: 100,
  sessionReplaySampleRate: 20,
  trackResources: true,
  trackUserInteractions: true,
  trackLongTasks: true,
  plugins: [reactPlugin({ router: false })],
});

const rootEl = document.getElementById("root");
if (!rootEl) {
  throw new Error("Root element #root not found");
}

ReactDOM.createRoot(rootEl).render(
  <React.StrictMode>
    <App />
  </React.StrictMode>,
);
