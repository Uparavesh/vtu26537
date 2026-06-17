import { useEffect, useState } from "react";
import {
  Alert, Box, CircularProgress, Grid,
  Paper, Slider, Typography,
} from "@mui/material";
import { fetchNotifications } from "../api/notifications";
import { getTopNNotifications } from "../utils/priorityInbox";
import { NotificationCard } from "../components/NotificationCard";
import { Log } from "../middleware/logger";

export function PriorityInboxPage() {
  const [notifications, setNotifications] = useState([]);
  const [topN, setTopN] = useState(10);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [viewed, setViewed] = useState(new Set());

  useEffect(() => {
    Log("frontend", "info", "page", "PriorityInboxPage mounted");
    const load = async () => {
      try {
        setLoading(true);
        const data = await fetchNotifications();
        setNotifications(data.notifications ?? []);
      } catch (err) {
        setError(err.message);
        Log("frontend", "error", "page",
          `PriorityInbox load error: ${err.message}`);
      } finally {
        setLoading(false);
      }
    };
    load();
  }, []);

  const prioritized = getTopNNotifications(notifications, topN);

  const handleView = (id) => {
    setViewed((prev) => new Set(prev).add(id));
  };

  return (
    <Box sx={{ maxWidth: 960, mx: "auto", px: 2, py: 4 }}>
      <Typography variant="h5" fontWeight={700} mb={3}>
        🔔 Priority Inbox
      </Typography>

      <Paper elevation={2} sx={{ p: 3, mb: 4 }}>
        <Typography gutterBottom>
          Show top <strong>{topN}</strong> notifications
        </Typography>
        <Slider
          value={topN}
          min={5}
          max={20}
          step={5}
          marks={[
            { value: 5, label: "5" },
            { value: 10, label: "10" },
            { value: 15, label: "15" },
            { value: 20, label: "20" },
          ]}
          onChange={(_, val) => {
            setTopN(val);
            Log("frontend", "info", "component",
              `Top N changed to ${val}`);
          }}
          sx={{ maxWidth: 400 }}
        />
      </Paper>

      {loading && (
        <Box display="flex" justifyContent="center" py={6}>
          <CircularProgress />
        </Box>
      )}

      {!loading && error && (
        <Alert severity="error">Failed to load: {error}</Alert>
      )}

      {!loading && !error && (
        <>
          <Typography variant="subtitle1" color="text.secondary" mb={2}>
            Showing {prioritized.length} of {notifications.length} notifications
          </Typography>
          <Grid container spacing={2}>
            {prioritized.map((n) => (
              <Grid item xs={12} sm={6} md={4} key={n.ID}>
                <NotificationCard
                  notification={n}
                  isViewed={viewed.has(n.ID)}
                  onView={handleView}
                />
              </Grid>
            ))}
          </Grid>
        </>
      )}
    </Box>
  );
}