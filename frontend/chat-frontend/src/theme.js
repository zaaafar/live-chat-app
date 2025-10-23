import { createTheme } from "@mui/material/styles";

const theme = createTheme({
  palette: {
    mode: "light",
    primary: {
      main: "#1976d2", // blue
    },
    secondary: {
      main: "#f50057",
    },
    background: {
      default: "#ffffff", // white background
      paper: "#f9f9f9", // slightly off-white for Paper components
    },
    text: {
      primary: "#000000", // black text
    },
  },
  typography: {
    fontFamily: "Roboto, Arial",
  },
});

export default theme;
