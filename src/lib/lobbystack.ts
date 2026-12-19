/** Self-hosted LobbyStack widget config for the marketing-site voice test. */

const trimTrailingSlash = (value: string) => value.replace(/\/$/, "");

export const LOBBYSTACK_ORIGIN = trimTrailingSlash(
  process.env.NEXT_PUBLIC_LOBBYSTACK_ORIGIN?.trim() || "",
);

export const LOBBYSTACK_WIDGET_KEY = process.env.NEXT_PUBLIC_LOBBYSTACK_WIDGET_KEY?.trim() || "";

export const isLobbyStackConfigured = Boolean(LOBBYSTACK_ORIGIN && LOBBYSTACK_WIDGET_KEY);

/** Loader URL served by the LobbyStack admin app (`/embed.js?key=…`). */
export function lobbyStackEmbedSrc(): string | null {
  if (!isLobbyStackConfigured) return null;
  const url = new URL("/embed.js", LOBBYSTACK_ORIGIN);
  url.searchParams.set("key", LOBBYSTACK_WIDGET_KEY);
  return url.toString();
}
