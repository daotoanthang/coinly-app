import AsyncStorage from "@react-native-async-storage/async-storage";
import * as Localization from "expo-localization";
import { createInstance } from "i18next";
import { initReactI18next } from "react-i18next";

import en from "./locales/en.json";
import vi from "./locales/vi.json";

const STORAGE_KEY = "language";
const supportedLngs = ["en", "vi"] as const;
type SupportedLng = (typeof supportedLngs)[number];

const resources = {
  en: { translation: en },
  vi: { translation: vi },
} as const;

function resolveDeviceLanguage(): SupportedLng {
  const languageCode = Localization.getLocales()[0]?.languageCode ?? "en";
  return languageCode.toLowerCase().startsWith("vi") ? "vi" : "en";
}

const i18n = createInstance();

i18n.use(initReactI18next).init({
  compatibilityJSON: "v4",
  lng: resolveDeviceLanguage(),
  fallbackLng: "en",
  resources,
  interpolation: {
    escapeValue: false,
  },
});

// Restore last selected language (async).
AsyncStorage.getItem(STORAGE_KEY)
  .then((lng) => {
    if (!lng) return;
    if (supportedLngs.includes(lng as SupportedLng)) {
      i18n.changeLanguage(lng as SupportedLng).catch(() => {});
    }
  })
  .catch(() => {});

// Persist language changes.
i18n.on("languageChanged", (lng) => {
  AsyncStorage.setItem(STORAGE_KEY, lng).catch(() => {});
});

export default i18n;
