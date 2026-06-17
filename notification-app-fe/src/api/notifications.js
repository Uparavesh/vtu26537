import { Log } from "../middleware/logger";

const API_BASE = import.meta.env.VITE_API_BASE;
const AUTH_TOKEN = import.meta.env.VITE_AUTH_TOKEN;

export async function fetchNotifications(params = {}) {
  await Log("frontend", "info", "api", 
    `Fetching notifications: ${JSON.stringify(params)}`);

  const url = new URL(`${API_BASE}/notifications`);
  if (params.limit) url.searchParams.set("limit", String(params.limit));
  if (params.page) url.searchParams.set("page", String(params.page));
  if (params.notification_type)
    url.searchParams.set("notification_type", params.notification_type);

  try {
    const res = await fetch(url.toString(), {
      headers: { Authorization: `Bearer ${AUTH_TOKEN}` },
    });

    if (!res.ok) {
      await Log("frontend", "error", "api", 
        `Fetch failed with status: ${res.status}`);
      throw new Error(`HTTP error: ${res.status}`);
    }

    const data = await res.json();
    await Log("frontend", "info", "api", 
      `Fetched ${data.notifications?.length} notifications`);
    return data;
  } catch (err) {
    await Log("frontend", "fatal", "api", 
      `Fetch exception: ${err.message}`);
    throw err;
  }
}