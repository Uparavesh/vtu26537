const AUTH_TOKEN = import.meta.env.VITE_AUTH_TOKEN;
const API_BASE = import.meta.env.VITE_API_BASE;

export async function Log(stack, level, pkg, message) {
  try {
    await fetch(`${API_BASE}/logs`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${AUTH_TOKEN}`,
      },
      body: JSON.stringify({
        stack,
        level,
        package: pkg,
        message,
      }),
    });
  } catch (err) {
    console.error("Logging error:", err);
  }
}