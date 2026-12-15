"use client";

import {
  createContext,
  useCallback,
  useContext,
  useMemo,
  useState,
  useSyncExternalStore,
  type ReactNode,
} from "react";

import type { DeliveryMode } from "./delivery-pickup-toggle";

export type CartItem = {
  key: string;
  slug: string;
  name: string;
  variantLabel?: string;
  price: number;
  quantity: number;
  note?: string;
  imageSrc: string;
};

type AddCartInput = Omit<CartItem, "key" | "quantity"> & { quantity?: number };

type CartState = {
  items: CartItem[];
  deliveryMode: DeliveryMode;
};

type CartContextValue = {
  items: CartItem[];
  totalCount: number;
  subtotal: number;
  deliveryMode: DeliveryMode;
  setDeliveryMode: (mode: DeliveryMode) => void;
  drawerOpen: boolean;
  setDrawerOpen: (open: boolean) => void;
  addItem: (item: AddCartInput) => void;
  updateQuantity: (key: string, delta: number) => void;
  removeItem: (key: string) => void;
  clearCart: () => void;
};

const STORAGE_KEY = "wt-food-playful-cart-v1";
const EMPTY_STATE: CartState = { items: [], deliveryMode: "delivery" };

const CartContext = createContext<CartContextValue | null>(null);

const listeners = new Set<() => void>();
let cachedRaw: string | null = null;
let cachedState: CartState = EMPTY_STATE;

function readStore(): CartState {
  if (typeof window === "undefined") return EMPTY_STATE;
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (raw === cachedRaw) return cachedState;
    cachedRaw = raw;
    if (!raw) {
      cachedState = EMPTY_STATE;
      return cachedState;
    }
    const parsed = JSON.parse(raw) as Partial<CartState>;
    cachedState = {
      items: Array.isArray(parsed.items) ? parsed.items : [],
      deliveryMode:
        parsed.deliveryMode === "pickup" || parsed.deliveryMode === "delivery"
          ? parsed.deliveryMode
          : "delivery",
    };
    return cachedState;
  } catch {
    return EMPTY_STATE;
  }
}

function writeStore(next: CartState) {
  cachedState = next;
  try {
    const raw = JSON.stringify(next);
    cachedRaw = raw;
    localStorage.setItem(STORAGE_KEY, raw);
  } catch {
    // ignore storage quota errors
  }
  for (const listener of listeners) listener();
}

function subscribeStore(cb: () => void) {
  listeners.add(cb);
  const onStorage = (e: StorageEvent) => {
    if (e.key === STORAGE_KEY) cb();
  };
  window.addEventListener("storage", onStorage);
  return () => {
    listeners.delete(cb);
    window.removeEventListener("storage", onStorage);
  };
}

function makeKey(slug: string, variantLabel?: string, note?: string): string {
  return [slug, variantLabel ?? "", (note ?? "").trim()].join("::");
}

export function CartProvider({ children }: { children: ReactNode }) {
  const state = useSyncExternalStore(subscribeStore, readStore, () => EMPTY_STATE);
  const [drawerOpen, setDrawerOpen] = useState(false);

  const setDeliveryMode = useCallback((mode: DeliveryMode) => {
    const cur = readStore();
    writeStore({ ...cur, deliveryMode: mode });
  }, []);

  const addItem = useCallback((input: AddCartInput) => {
    const cur = readStore();
    const qty = input.quantity ?? 1;
    const key = makeKey(input.slug, input.variantLabel, input.note);
    const existing = cur.items.find((i) => i.key === key);
    const items = existing
      ? cur.items.map((i) => (i.key === key ? { ...i, quantity: i.quantity + qty } : i))
      : [...cur.items, { ...input, key, quantity: qty }];
    writeStore({ ...cur, items });
  }, []);

  const updateQuantity = useCallback((key: string, delta: number) => {
    const cur = readStore();
    const items = cur.items
      .map((i) => (i.key === key ? { ...i, quantity: i.quantity + delta } : i))
      .filter((i) => i.quantity > 0);
    writeStore({ ...cur, items });
  }, []);

  const removeItem = useCallback((key: string) => {
    const cur = readStore();
    writeStore({ ...cur, items: cur.items.filter((i) => i.key !== key) });
  }, []);

  const clearCart = useCallback(() => {
    const cur = readStore();
    writeStore({ ...cur, items: [] });
  }, []);

  const totalCount = useMemo(
    () => state.items.reduce((sum, item) => sum + item.quantity, 0),
    [state.items],
  );
  const subtotal = useMemo(
    () => state.items.reduce((sum, item) => sum + item.price * item.quantity, 0),
    [state.items],
  );

  const value = useMemo<CartContextValue>(
    () => ({
      items: state.items,
      totalCount,
      subtotal,
      deliveryMode: state.deliveryMode,
      setDeliveryMode,
      drawerOpen,
      setDrawerOpen,
      addItem,
      updateQuantity,
      removeItem,
      clearCart,
    }),
    [
      state.items,
      state.deliveryMode,
      totalCount,
      subtotal,
      setDeliveryMode,
      drawerOpen,
      addItem,
      updateQuantity,
      removeItem,
      clearCart,
    ],
  );

  return <CartContext.Provider value={value}>{children}</CartContext.Provider>;
}

export function useCart(): CartContextValue {
  const ctx = useContext(CartContext);
  if (!ctx) {
    throw new Error("useCart must be used inside <CartProvider>");
  }
  return ctx;
}
