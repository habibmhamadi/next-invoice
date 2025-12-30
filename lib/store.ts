"use client";

import { create } from "zustand";
import { v4 as uuidv4 } from "uuid";
import type { Invoice, InvoiceItem, UserSettings, SavedDraft, TemplateId, Party, Discount } from "./types";
import { createDefaultInvoice, createDefaultItem } from "./defaults";
import {
  saveCurrentDraft,
  loadCurrentDraft,
  saveSettings,
  loadSettings,
  saveDraft,
  loadAllDrafts,
  deleteDraft as deleteStoredDraft,
  clearAllStorage,
  defaultSettings,
} from "./storage";

interface InvoiceStore {
  invoice: Invoice;
  settings: UserSettings;
  savedDrafts: SavedDraft[];
  isLoading: boolean;
  hasHydrated: boolean;
  
  setInvoice: (invoice: Invoice) => void;
  updateInvoice: (updates: Partial<Invoice>) => void;
  updateSeller: (updates: Partial<Party>) => void;
  updateBuyer: (updates: Partial<Party>) => void;
  
  addItem: () => void;
  updateItem: (id: string, updates: Partial<InvoiceItem>) => void;
  removeItem: (id: string) => void;
  duplicateItem: (id: string) => void;
  moveItem: (fromIndex: number, toIndex: number) => void;
  
  setDiscount: (discount: Discount) => void;
  setTemplate: (templateId: TemplateId) => void;
  setLogo: (logo: Invoice["logo"]) => void;
  
  updateSettings: (updates: Partial<UserSettings>) => void;
  
  saveDraftSlot: (title: string) => Promise<void>;
  loadDraftSlot: (id: string) => void;
  deleteDraftSlot: (id: string) => Promise<void>;
  
  resetInvoice: () => void;
  clearAll: () => Promise<void>;
  
  hydrate: () => Promise<void>;
}

const debounce = <T extends (...args: unknown[]) => void>(fn: T, ms: number) => {
  let timeoutId: ReturnType<typeof setTimeout>;
  return (...args: Parameters<T>) => {
    clearTimeout(timeoutId);
    timeoutId = setTimeout(() => fn(...args), ms);
  };
};

const debouncedSave = debounce((invoice: Invoice) => {
  saveCurrentDraft(invoice);
}, 500);

export const useInvoiceStore = create<InvoiceStore>((set, get) => ({
  invoice: createDefaultInvoice(),
  settings: defaultSettings,
  savedDrafts: [],
  isLoading: true,
  hasHydrated: false,

  setInvoice: (invoice) => {
    set({ invoice });
    debouncedSave(invoice);
  },

  updateInvoice: (updates) => {
    const newInvoice = {
      ...get().invoice,
      ...updates,
      updatedAt: new Date().toISOString(),
    };
    set({ invoice: newInvoice });
    debouncedSave(newInvoice);
  },

  updateSeller: (updates) => {
    const newInvoice = {
      ...get().invoice,
      seller: { ...get().invoice.seller, ...updates },
      updatedAt: new Date().toISOString(),
    };
    set({ invoice: newInvoice });
    debouncedSave(newInvoice);
  },

  updateBuyer: (updates) => {
    const newInvoice = {
      ...get().invoice,
      buyer: { ...get().invoice.buyer, ...updates },
      updatedAt: new Date().toISOString(),
    };
    set({ invoice: newInvoice });
    debouncedSave(newInvoice);
  },

  addItem: () => {
    const newInvoice = {
      ...get().invoice,
      items: [...get().invoice.items, createDefaultItem()],
      updatedAt: new Date().toISOString(),
    };
    set({ invoice: newInvoice });
    debouncedSave(newInvoice);
  },

  updateItem: (id, updates) => {
    const newInvoice = {
      ...get().invoice,
      items: get().invoice.items.map((item) =>
        item.id === id ? { ...item, ...updates } : item
      ),
      updatedAt: new Date().toISOString(),
    };
    set({ invoice: newInvoice });
    debouncedSave(newInvoice);
  },

  removeItem: (id) => {
    const items = get().invoice.items.filter((item) => item.id !== id);
    if (items.length === 0) {
      items.push(createDefaultItem());
    }
    const newInvoice = {
      ...get().invoice,
      items,
      updatedAt: new Date().toISOString(),
    };
    set({ invoice: newInvoice });
    debouncedSave(newInvoice);
  },

  duplicateItem: (id) => {
    const items = [...get().invoice.items];
    const index = items.findIndex((item) => item.id === id);
    if (index !== -1) {
      const duplicate = { ...items[index], id: uuidv4() };
      items.splice(index + 1, 0, duplicate);
    }
    const newInvoice = {
      ...get().invoice,
      items,
      updatedAt: new Date().toISOString(),
    };
    set({ invoice: newInvoice });
    debouncedSave(newInvoice);
  },

  moveItem: (fromIndex, toIndex) => {
    const items = [...get().invoice.items];
    const [removed] = items.splice(fromIndex, 1);
    items.splice(toIndex, 0, removed);
    const newInvoice = {
      ...get().invoice,
      items,
      updatedAt: new Date().toISOString(),
    };
    set({ invoice: newInvoice });
    debouncedSave(newInvoice);
  },

  setDiscount: (discount) => {
    const newInvoice = {
      ...get().invoice,
      discount,
      updatedAt: new Date().toISOString(),
    };
    set({ invoice: newInvoice });
    debouncedSave(newInvoice);
  },

  setTemplate: (templateId) => {
    const newInvoice = {
      ...get().invoice,
      templateId,
      updatedAt: new Date().toISOString(),
    };
    set({ invoice: newInvoice });
    debouncedSave(newInvoice);
  },

  setLogo: (logo) => {
    const newInvoice = {
      ...get().invoice,
      logo,
      updatedAt: new Date().toISOString(),
    };
    set({ invoice: newInvoice });
    debouncedSave(newInvoice);
  },

  updateSettings: (updates) => {
    const newSettings = { ...get().settings, ...updates };
    set({ settings: newSettings });
    saveSettings(newSettings);
  },

  saveDraftSlot: async (title) => {
    const draft: SavedDraft = {
      id: uuidv4(),
      title,
      invoice: get().invoice,
      savedAt: new Date().toISOString(),
    };
    await saveDraft(draft);
    const drafts = await loadAllDrafts();
    set({ savedDrafts: drafts });
  },

  loadDraftSlot: (id) => {
    const draft = get().savedDrafts.find((d) => d.id === id);
    if (draft) {
      set({ invoice: draft.invoice });
      debouncedSave(draft.invoice);
    }
  },

  deleteDraftSlot: async (id) => {
    await deleteStoredDraft(id);
    const drafts = await loadAllDrafts();
    set({ savedDrafts: drafts });
  },

  resetInvoice: () => {
    const { settings } = get();
    const invoiceNumber = `${settings.invoicePrefix}${settings.nextInvoiceNumber}`;
    const newInvoice = createDefaultInvoice(invoiceNumber);
    set({ invoice: newInvoice });
    debouncedSave(newInvoice);
  },

  clearAll: async () => {
    await clearAllStorage();
    set({
      invoice: createDefaultInvoice(),
      settings: defaultSettings,
      savedDrafts: [],
    });
  },

  hydrate: async () => {
    set({ isLoading: true });
    try {
      const [savedInvoice, savedSettings, drafts] = await Promise.all([
        loadCurrentDraft(),
        loadSettings(),
        loadAllDrafts(),
      ]);

      set({
        invoice: savedInvoice || createDefaultInvoice(`${savedSettings.invoicePrefix}${savedSettings.nextInvoiceNumber}`),
        settings: savedSettings,
        savedDrafts: drafts,
        isLoading: false,
        hasHydrated: true,
      });
    } catch (error) {
      console.warn("Hydration failed:", error);
      set({ isLoading: false, hasHydrated: true });
    }
  },
}));

