import type AppID from "ibmcloud-appid-js";
import type { AppIdTokens } from "ibmcloud-appid-js";

const TOKEN_STORAGE_KEY = "truth-shield.ibm-app-id.tokens";

const clientId = import.meta.env.VITE_IBM_APP_ID_CLIENT_ID as string | undefined;
const discoveryEndpoint = import.meta.env.VITE_IBM_APP_ID_DISCOVERY_ENDPOINT as string | undefined;

let appIdClient: AppID | null = null;
let initPromise: Promise<AppID> | null = null;

function hasValidExpiry(tokens: AppIdTokens): boolean {
  const expiry = tokens.accessTokenPayload?.exp || tokens.idTokenPayload?.exp;
  if (!expiry) return false;

  const now = Math.floor(Date.now() / 1000);
  return expiry > now + 60;
}

function getStoredTokens(): AppIdTokens | null {
  const raw = sessionStorage.getItem(TOKEN_STORAGE_KEY);
  if (!raw) return null;

  try {
    const tokens = JSON.parse(raw) as AppIdTokens;
    if (tokens.accessToken && tokens.idToken && hasValidExpiry(tokens)) {
      return tokens;
    }
  } catch {
    sessionStorage.removeItem(TOKEN_STORAGE_KEY);
  }

  return null;
}

function storeTokens(tokens: AppIdTokens) {
  sessionStorage.setItem(TOKEN_STORAGE_KEY, JSON.stringify(tokens));
}

function getAuthErrorMessage(error: unknown): string {
  const raw =
    error instanceof Error
      ? error.message
      : typeof error === "string"
        ? error
        : JSON.stringify(error);

  if (raw.includes("response_mode") && raw.includes("web_message")) {
    return "This IBM App ID client is not a Single-page application client. Create an App ID application of type Single-page application, then use its clientId in .env.";
  }

  if (raw.includes("invalid_client")) {
    return "IBM App ID rejected this client. Use the clientId from App ID > Applications > Single-page application, not Service credentials.";
  }

  return raw || "IBM App ID login failed.";
}

async function getAppIdClient(): Promise<AppID> {
  if (!clientId || !discoveryEndpoint) {
    throw new Error(
      "IBM App ID is not configured. Add VITE_IBM_APP_ID_CLIENT_ID and VITE_IBM_APP_ID_DISCOVERY_ENDPOINT to .env.",
    );
  }

  if (appIdClient) return appIdClient;

  if (!initPromise) {
    initPromise = (async () => {
      const { default: AppID } = await import("ibmcloud-appid-js");
      const client = new AppID();
      await client.init({
        clientId,
        discoveryEndpoint,
      });
      appIdClient = client;
      return client;
    })();
  }

  return initPromise;
}

export async function ensureIbmAppIdLogin(): Promise<AppIdTokens> {
  const existingTokens = getStoredTokens();
  if (existingTokens) return existingTokens;

  const client = await getAppIdClient();
  let tokens: AppIdTokens;

  try {
    tokens = await client.signin();
  } catch (error) {
    throw new Error(getAuthErrorMessage(error));
  }

  storeTokens(tokens);

  return tokens;
}
