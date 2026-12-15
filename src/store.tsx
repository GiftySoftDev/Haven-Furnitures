/* eslint-disable react-refresh/only-export-components */
import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
  type ReactNode,
} from "react";
import { getProduct } from "./data/data";

export const DELIVERY = 2;
export const DISCOUNT = 2;

export interface CartLine {
  id: string;
  color: string;
  qty: number;
}

interface Store {
  lines: CartLine[];
  count: number;
  subtotal: number;
  total: number;
  favorites: string[];
  add: (id: string, color: string, qty?: number) => void;
  setQty: (id: string, color: string, qty: number) => void;
  remove: (id: string, color: string) => void;
  clearCart: () => void;
  toggleFavorite: (id: string) => void;
  reset: () => void;
}

const StoreContext = createContext<Store | null>(null);

function usePersisted<T>(key: string, initial: T) {
  const [value, setValue] = useState<T>(() => {
    try {
      const raw = localStorage.getItem(key);
      return raw ? (JSON.parse(raw) as T) : initial;
    } catch {
      return initial;
    }
  });
  useEffect(() => {
    try {
      localStorage.setItem(key, JSON.stringify(value));
    } catch {
      /* storage unavailable (private mode): keep in memory only */
    }
  }, [key, value]);
  return [value, setValue] as const;
}

export const StoreProvider = ({ children }: { children: ReactNode }) => {
  const [lines, setLines] = usePersisted<CartLine[]>("haven:cart", []);
  const [favorites, setFavorites] = usePersisted<string[]>("haven:favorites", []);

  const add = useCallback(
    (id: string, color: string, qty = 1) =>
      setLines((prev) =>
        prev.some((l) => l.id === id && l.color === color)
          ? prev.map((l) => (l.id === id && l.color === color ? { ...l, qty: l.qty + qty } : l))
          : [...prev, { id, color, qty }],
      ),
    [setLines],
  );
  const setQty = useCallback(
    (id: string, color: string, qty: number) =>
      setLines((prev) =>
        prev.map((l) => (l.id === id && l.color === color ? { ...l, qty: Math.max(1, qty) } : l)),
      ),
    [setLines],
  );
  const remove = useCallback(
    (id: string, color: string) =>
      setLines((prev) => prev.filter((l) => !(l.id === id && l.color === color))),
    [setLines],
  );
  const clearCart = useCallback(() => setLines([]), [setLines]);
  const toggleFavorite = useCallback(
    (id: string) =>
      setFavorites((prev) => (prev.includes(id) ? prev.filter((f) => f !== id) : [...prev, id])),
    [setFavorites],
  );
  const reset = useCallback(() => {
    setLines([]);
    setFavorites([]);
  }, [setLines, setFavorites]);

  const value = useMemo<Store>(() => {
    const valid = lines.filter((l) => getProduct(l.id));
    const subtotal = valid.reduce((sum, l) => sum + getProduct(l.id)!.price * l.qty, 0);
    const count = valid.reduce((n, l) => n + l.qty, 0);
    return {
      lines: valid,
      count,
      subtotal,
      total: count ? subtotal + DELIVERY - DISCOUNT : 0,
      favorites,
      add,
      setQty,
      remove,
      clearCart,
      toggleFavorite,
      reset,
    };
  }, [lines, favorites, add, setQty, remove, clearCart, toggleFavorite, reset]);

  return <StoreContext.Provider value={value}>{children}</StoreContext.Provider>;
};

export const useStore = () => {
  const ctx = useContext(StoreContext);
  if (!ctx) throw new Error("useStore must be used inside <StoreProvider>");
  return ctx;
};

export const money = (n: number) => `$${n.toFixed(2)}`;
