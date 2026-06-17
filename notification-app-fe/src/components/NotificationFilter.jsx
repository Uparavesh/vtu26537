import { ToggleButton, ToggleButtonGroup, Typography, Box } from "@mui/material";
import { Log } from "../middleware/logger";

const filters = ["All", "Placement", "Result", "Event"];

export function NotificationFilter({ value, onChange }) {
  return (
    <Box>
      <Typography variant="subtitle2" mb={1} color="text.secondary">
        Filter by Type:
      </Typography>
      <ToggleButtonGroup
        value={value}
        exclusive
        onChange={(_, newVal) => {
          if (newVal !== null) {
            Log("frontend", "info", "component",
              `Filter changed to: ${newVal}`);
            onChange(newVal);
          }
        }}
        size="small"
        sx={{ flexWrap: "wrap", gap: 0.5 }}
      >
        {filters.map((type) => (
          <ToggleButton
            key={type}
            value={type}
            sx={{ textTransform: "none", px: 2 }}
          >
            {type}
          </ToggleButton>
        ))}
      </ToggleButtonGroup>
    </Box>
  );
}