import { useState, useEffect } from "react";
import { fetchNotifications } from "../api/notifications";
import { Log } from "../middleware/logger";

export function useNotifications(filter, page) {
  const [notifications, setNotifications] = useState([]);
  const [totalPages, setTotalPages] = useState(1);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  const LIMIT = 9;

  useEffect(() => {
    const load = async () => {
      try {
        setLoading(true);
        setError(null);
        await Log("frontend", "info", "hook",
          `useNotifications called - filter: ${filter}, page: ${page}`);

        const params = { limit: LIMIT, page: page || 1 };
        if (filter && filter !== "All") {
          params.notification_type = filter;
        }

        const data = await fetchNotifications(params);
        setNotifications(data.notifications ?? []);

        if ((data.notifications ?? []).length < LIMIT) {
          setTotalPages(page || 1);
        } else {
          setTotalPages((page || 1) + 1);
        }

        await Log("frontend", "info", "hook",
          `Notifications loaded successfully`);
      } catch (err) {
        setError(err.message);
        await Log("frontend", "error", "hook",
          `useNotifications error: ${err.message}`);
      } finally {
        setLoading(false);
      }
    };

    load();
  }, [filter, page]);

  return { notifications, totalPages, loading, error };
}