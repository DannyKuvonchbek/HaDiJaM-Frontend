import { createTheme } from "@mui/material/styles";

export const theme = createTheme({
  palette: {
    mode: "light",
    primary: { main: "#384860", contrastText: "#ffffff" },
    secondary: { main: "#e8ccd7", contrastText: "#1b2432" },
    background: { default: "#f7f7fa", paper: "#ffffff" },
    text: { primary: "#1b2432", secondary: "#505d6d" },
  },
  shape: { borderRadius: 12 },
  components: {
    MuiButton: {
      styleOverrides: { root: { textTransform: "none", fontWeight: 600 } },
    },
  },
});
