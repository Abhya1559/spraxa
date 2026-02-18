import { Provider } from "@/components/ui/provider";
import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import "./index.css";
import App from "./App.tsx";
import { ChakraProvider, createSystem, defaultConfig } from "@chakra-ui/react";
const system = createSystem(defaultConfig, {
  cssVarsRoot: ":host, :root",
  preflight: false, // This stops Chakra from adding its own global CSS reset
});

createRoot(document.getElementById("root")!).render(
  <StrictMode>
    <ChakraProvider value={system}>
      <App />
    </ChakraProvider>
  </StrictMode>,
);
