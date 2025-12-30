import { get, set, del, keys } from "idb-keyval";
import type { Invoice, SavedDraft, UserSettings } from "./types";

const STORAGE_VERSION = 1;
const CURRENT_DRAFT_KEY = "invoice_current_draft";
const SETTINGS_KEY = "invoice_settings";
const DRAFTS_PREFIX = "invoice_draft_";
const LOGO_KEY = "invoice_logo";
const VERSION_KEY = "invoice_storage_version";

export const defaultSettings: UserSettings = {
  currency: "USD",
  currencySymbol: "$",
  dateFormat: "MMM dd, yyyy",
  numberFormat: "en-US",
  defaultTaxRate: 0,
  invoicePrefix: "INV-",
  nextInvoiceNumber: 1001,
};

export async function initStorage(): Promise<void> {
  try {
    const version = await get(VERSION_KEY);
    if (!version || version < STORAGE_VERSION) {
      await set(VERSION_KEY, STORAGE_VERSION);
    }
  } catch (error) {
    console.warn("Storage initialization failed:", error);
  }
}

export async function saveCurrentDraft(invoice: Invoice): Promise<void> {
  try {
    await set(CURRENT_DRAFT_KEY, invoice);
  } catch (error) {
    console.warn("Failed to save draft:", error);
    throw new Error("Storage quota exceeded. Please remove some saved drafts.");
  }
}

export async function loadCurrentDraft(): Promise<Invoice | null> {
  try {
    const draft = await get<Invoice>(CURRENT_DRAFT_KEY);
    return draft || null;
  } catch (error) {
    console.warn("Failed to load draft:", error);
    return null;
  }
}

export async function clearCurrentDraft(): Promise<void> {
  try {
    await del(CURRENT_DRAFT_KEY);
  } catch (error) {
    console.warn("Failed to clear draft:", error);
  }
}

export async function saveSettings(settings: UserSettings): Promise<void> {
  try {
    await set(SETTINGS_KEY, settings);
  } catch (error) {
    console.warn("Failed to save settings:", error);
  }
}

export async function loadSettings(): Promise<UserSettings> {
  try {
    const settings = await get<UserSettings>(SETTINGS_KEY);
    return settings || defaultSettings;
  } catch (error) {
    console.warn("Failed to load settings:", error);
    return defaultSettings;
  }
}

export async function saveDraft(draft: SavedDraft): Promise<void> {
  try {
    await set(`${DRAFTS_PREFIX}${draft.id}`, draft);
  } catch (error) {
    console.warn("Failed to save draft:", error);
    throw new Error("Storage quota exceeded. Please remove some saved drafts.");
  }
}

export async function loadAllDrafts(): Promise<SavedDraft[]> {
  try {
    const allKeys = await keys();
    const draftKeys = allKeys.filter(
      (key) => typeof key === "string" && key.startsWith(DRAFTS_PREFIX)
    );
    const drafts: SavedDraft[] = [];
    for (const key of draftKeys) {
      const draft = await get<SavedDraft>(key);
      if (draft) drafts.push(draft);
    }
    return drafts.sort(
      (a, b) => new Date(b.savedAt).getTime() - new Date(a.savedAt).getTime()
    );
  } catch (error) {
    console.warn("Failed to load drafts:", error);
    return [];
  }
}

export async function deleteDraft(id: string): Promise<void> {
  try {
    await del(`${DRAFTS_PREFIX}${id}`);
  } catch (error) {
    console.warn("Failed to delete draft:", error);
  }
}

export async function saveLogo(dataUrl: string): Promise<void> {
  try {
    await set(LOGO_KEY, dataUrl);
  } catch (error) {
    console.warn("Failed to save logo:", error);
    throw new Error("Logo is too large. Please use an image under 2MB.");
  }
}

export async function loadLogo(): Promise<string | null> {
  try {
    const logo = await get<string>(LOGO_KEY);
    return logo || null;
  } catch (error) {
    console.warn("Failed to load logo:", error);
    return null;
  }
}

export async function deleteLogo(): Promise<void> {
  try {
    await del(LOGO_KEY);
  } catch (error) {
    console.warn("Failed to delete logo:", error);
  }
}

export async function clearAllStorage(): Promise<void> {
  try {
    const allKeys = await keys();
    for (const key of allKeys) {
      await del(key);
    }
  } catch (error) {
    console.warn("Failed to clear storage:", error);
  }
}

export function exportInvoiceAsJson(invoice: Invoice): string {
  return JSON.stringify(invoice, null, 2);
}

export function importInvoiceFromJson(json: string): Invoice {
  try {
    const parsed = JSON.parse(json);
    if (!parsed.id || !parsed.invoiceNumber || !parsed.seller || !parsed.buyer) {
      throw new Error("Invalid invoice format");
    }
    return parsed as Invoice;
  } catch (error) {
    throw new Error("Failed to parse invoice JSON. Please check the file format.");
  }
}

