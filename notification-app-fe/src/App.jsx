import { useEffect } from "react";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import { AppBar, Box, Button, CssBaseline, ThemeProvider, Toolbar, Typography, createTheme } from "@mui/material";
import { Link, useLocation } from "react-router-dom";
import { NotificationsPage } from "./pages/NotificationsPage";
import { PriorityInboxPage } from "./pages/PriorityInboxPage";
import { Log } from "./middleware/logger";

const theme = createTheme({
  palette: {
    primary: { main: "#1a237e" },
  },
});

function NavBar() {
  const location = useLocation();
  return (
    <AppBar position="static" sx={{ backgroundColor: "#1a237e" }}>
      <Toolbar>
        <Typography variant="h6" sx={{ flexGrow: 1, fontWeight: "bold" }}>
          Campus Notifications
        </Typography>
        <Button
          color="inherit"
          component={Link}
          to="/"
          variant={location.pathname === "/" ? "outlined" : "text"}
        >
          Priority Inbox
        </Button>
        <Button
          color="inherit"
          component={Link}
          to="/all"
          variant={location.pathname === "/all" ? "outlined" : "text"}
        >
          All Notifications
        </Button>
      </Toolbar>
    </AppBar>
  );
}

function AppRoutes() {
  return (
    <>
      <NavBar />
      <Routes>
        <Route path="/" element={<PriorityInboxPage />} />
        <Route path="/all" element={<NotificationsPage />} />
      </Routes>
    </>
  );
}

export default function App() {
  useEffect(() => {
    Log("frontend", "info", "page", "Application started");
  }, []);

  return (
    <ThemeProvider theme={theme}>
      <CssBaseline />
      <BrowserRouter>
        <AppRoutes />
      </BrowserRouter>
    </ThemeProvider>
  );
}