import { getRequestConfig } from "next-intl/server";
import { defaultLocale } from "./config";
import en from "./messages/en.json";

/**
 * English is the only active catalog today. When locale routing is enabled,
 * resolve the locale from the request and load its catalog here.
 */
export default getRequestConfig(async () => ({
  locale: defaultLocale,
  messages: en,
  timeZone: "Europe/Berlin",
}));
