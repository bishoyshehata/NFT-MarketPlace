import { HotUpdater } from "@hot-updater/react-native";

const baseURL = process.env.EXPO_PUBLIC_HOT_UPDATER_BASE_URL;
const clientApiKey = process.env.EXPO_PUBLIC_HOT_UPDATER_API_KEY;

if (!baseURL || !clientApiKey) {
  throw new Error("Missing Hot Updater configuration");
}

export const hotUpdater = HotUpdater.init({
  baseURL,
  requestHeaders: {
    "x-api-key": clientApiKey,
  },
  onError: (error) => {
    console.error("Hot Updater error:", error);
  },
});
