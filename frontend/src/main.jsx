import { useState } from "react";
import { createRoot } from "react-dom/client";
import { ThemeProvider, createTheme, CssBaseline } from "@mui/material";
import App from "./App.jsx";

function Root() {
  const [mode, setMode] = useState("dark");
  const theme = createTheme({
    palette: {
      mode,
      primary: { main: "#1a7cff" },
      ...(mode === "dark" && {
        background: { default: "#0b0f1c", paper: "#111625" },
      }),
    },
    shape: { borderRadius: 12 },
  });
  return (
    <ThemeProvider theme={theme}>
      <CssBaseline />
      <App toggleMode={() => setMode(mode === "dark" ? "light" : "dark")} />
    </ThemeProvider>
  );
}

createRoot(document.getElementById("root")).render(<Root />);
