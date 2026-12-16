import AsyncStorage from "@react-native-async-storage/async-storage";
import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
  type ReactNode,
} from "react";
import { getProduct } from "./data";

export const DELIVERY = 2;
export const DISCOUNT = 2;
export interface Line {
  id: string;
  color: string;
  qty: number;
}

interface Store {
  lines: Line[];
  count: number;
  subtotal: number;
  total: number;
  favourites: string[];
  add: (id: string, color: string, qty?: number) => void;
  setQty: (id: string, color: string, qty: number) => void;
  remove: (id: string, color: string) => void;
  clearCart: () => void;
  toggleFavourite: (id: string) => void;
  reset: () => void;
}
const Ctx = createContext<Store | null>(null);

export const StoreProvider = ({ children }: { children: ReactNode }) => {
  const [lines, setLines] = useState<Line[]>([]);
  const [favourites, setfavourites] = useState<string[]>([]);
  const [ready, setReady] = useState(false);

  useEffect(() => {
    AsyncStorage.getItem("haven:state")
      .then((raw) => {
        if (raw) {
          const s = JSON.parse(raw);
          setLines(s.lines ?? []);
          setfavourites(s.favourites ?? []);
        }
      })
      .catch(() => {})
      .finally(() => setReady(true));
  }, []);
  useEffect(() => {
    if (ready)
      AsyncStorage.setItem("haven:state", JSON.stringify({ lines, favourites })).catch(
        () => {},
      );
  }, [ready, lines, favourites]);

  const same = (l: Line, id: string, color: string) => l.id === id && l.color === color;
  const add = useCallback(
    (id: string, color: string, qty = 1) =>
      setLines((p) =>
        p.some((l) => same(l, id, color))
          ? p.map((l) => (same(l, id, color) ? { ...l, qty: l.qty + qty } : l))
          : [...p, { id, color, qty }],
      ),
    [],
  );
  const setQty = useCallback(
    (id: string, color: string, qty: number) =>
      setLines((p) =>
        p.map((l) => (same(l, id, color) ? { ...l, qty: Math.max(1, qty) } : l)),
      ),
    [],
  );
  const remove = useCallback(
    (id: string, color: string) => setLines((p) => p.filter((l) => !same(l, id, color))),
    [],
  );
  const toggleFavourite = useCallback(
    (id: string) =>
      setfavourites((p) => (p.includes(id) ? p.filter((f) => f !== id) : [...p, id])),
    [],
  );

  const value = useMemo<Store>(() => {
    const valid = lines.filter((l) => getProduct(l.id));
    const subtotal = valid.reduce((s, l) => s + getProduct(l.id)!.price * l.qty, 0);
    const count = valid.reduce((n, l) => n + l.qty, 0);
    return {
      lines: valid,
      count,
      subtotal,
      total: count ? subtotal + DELIVERY - DISCOUNT : 0,
      favourites,
      add,
      setQty,
      remove,
      clearCart: () => setLines([]),
      toggleFavourite,
      reset: () => {
        setLines([]);
        setfavourites([]);
      },
    };
  }, [lines, favourites, add, setQty, remove, toggleFavourite]);

  return <Ctx.Provider value={value}>{children}</Ctx.Provider>;
};

export const useStore = () => {
  const c = useContext(Ctx);
  if (!c) throw new Error("useStore must be used inside <StoreProvider>");
  return c;
};
