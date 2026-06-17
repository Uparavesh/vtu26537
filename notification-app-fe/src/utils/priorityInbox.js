import { Log } from "../middleware/logger";

const PRIORITY_WEIGHT = {
  Placement: 3,
  Result: 2,
  Event: 1,
};

export function getTopNNotifications(notifications, n) {
  Log("frontend", "info", "utils",
    `Computing top ${n} from ${notifications.length} notifications`);

  const sorted = [...notifications].sort((a, b) => {
    const priorityDiff =
      (PRIORITY_WEIGHT[b.Type] || 0) - (PRIORITY_WEIGHT[a.Type] || 0);
    if (priorityDiff !== 0) return priorityDiff;
    return new Date(b.Timestamp).getTime() - new Date(a.Timestamp).getTime();
  });

  return sorted.slice(0, n);
}