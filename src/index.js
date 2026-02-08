import React from "react";
import { createRoot } from "react-dom/client";

import App from "./components/App";

console.log("SCRIPT IS EXECUTING - TOP OF FILE");

console.log("ABOUT TO GET ROOT ELEMENT");
const rootElement = document.getElementById("root");
console.log("Root element:", rootElement);

if (rootElement) {
  const root = createRoot(rootElement);
  console.log("ABOUT TO RENDER");
  root.render(<App />);
  console.log("RENDER CALLED");
} else {
  console.error("NO ROOT ELEMENT FOUND!");
}
