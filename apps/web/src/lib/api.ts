import type { BootstrapResponse, PullResponse } from "@pocketrealm/shared";

const API_BASE = import.meta.env.VITE_API_BASE_URL ?? "http://localhost:3001";

export async function fetchBootstrap(): Promise<BootstrapResponse> {
  const response = await fetch(`${API_BASE}/api/bootstrap`);
  if (!response.ok) {
    throw new Error("Failed to load bootstrap data.");
  }

  return response.json();
}

export async function performPull(count: 1 | 10): Promise<PullResponse> {
  const response = await fetch(`${API_BASE}/api/gacha/pull`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json"
    },
    body: JSON.stringify({ count })
  });

  if (!response.ok) {
    const body = await response.json().catch(() => ({ message: "Pull failed." }));
    throw new Error(body.message ?? "Pull failed.");
  }

  return response.json();
}

export async function resetPlayer() {
  const response = await fetch(`${API_BASE}/api/player/reset`, {
    method: "POST"
  });

  if (!response.ok) {
    throw new Error("Failed to reset player.");
  }

  return response.json();
}
