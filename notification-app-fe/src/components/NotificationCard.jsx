import { Card, CardContent, Box, Chip, Typography } from "@mui/material";
import { Log } from "../middleware/logger";

const TYPE_COLOR = {
  Placement: "success",
  Result: "warning",
  Event: "info",
};

export function NotificationCard({ notification, isViewed, onView }) {
  const handleClick = () => {
    if (!isViewed && onView) {
      Log("frontend", "info", "component",
        `Notification ${notification.ID} viewed`);
      onView(notification.ID);
    }
  };

  return (
    <Card
      onClick={handleClick}
      elevation={isViewed ? 1 : 4}
      sx={{
        cursor: "pointer",
        opacity: isViewed ? 0.6 : 1,
        border: isViewed ? "1px solid #e0e0e0" : "2px solid #1a237e",
        transition: "all 0.3s ease",
        "&:hover": { transform: "translateY(-2px)", boxShadow: 6 },
      }}
    >
      <CardContent>
        <Box display="flex" justifyContent="space-between" alignItems="center" mb={1}>
          <Chip
            label={notification.Type}
            color={TYPE_COLOR[notification.Type] || "default"}
            size="small"
          />
          {!isViewed && (
            <Chip label="New" color="primary" size="small" variant="outlined" />
          )}
        </Box>
        <Typography variant="body1" fontWeight="medium" gutterBottom>
          {notification.Message}
        </Typography>
        <Typography variant="caption" color="text.secondary">
          {new Date(notification.Timestamp).toLocaleString()}
        </Typography>
      </CardContent>
    </Card>
  );
}