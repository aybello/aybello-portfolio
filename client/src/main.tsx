import { createRoot } from "react-dom/client";
import App from "./App";
import "./index.css";

createRoot(document.getElementById("root")!).render(<App />);

const endpoint = import.meta.env.VITE_ANALYTICS_ENDPOINT;
const websiteId = import.meta.env.VITE_ANALYTICS_WEBSITE_ID;
if (import.meta.env.PROD && endpoint && websiteId) {
  const analytics = document.createElement("script");
  analytics.src = endpoint.replace(/\/$/, "") + "/umami";
  analytics.dataset.websiteId = websiteId;
  analytics.defer = true;
  document.head.appendChild(analytics);
}
