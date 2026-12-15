import { useState } from "react";
import { Link } from "react-router-dom";
import DetailsHeader, { IconButton } from "../components/ui/DetailsHeader";
import QtyStepper from "../components/ui/QtyStepper";
import Button from "../components/ui/Button";
import { colors, getProduct, myCart } from "../data/data";
import { DELIVERY, DISCOUNT, money, useStore } from "../store";

const Row = ({ label, value, bold }: { label: string; value: string; bold?: boolean }) => (
  <div className={`flex justify-between ${bold ? "mt-4 text-xl font-bold text-[#202020]" : "text-base text-[#787878]"}`}>
    <span>{label}</span>
    <span className={`tabular-nums ${bold ? "" : "text-sm font-semibold text-[#202020]"}`}>{value}</span>
  </div>
);

const Cart = () => {
  const { lines, count, subtotal, total, setQty, remove, clearCart } = useStore();
  const [menu, setMenu] = useState(false);
  const [ordered, setOrdered] = useState(false);

  if (ordered) {
    return (
      <div className="flex min-h-dvh flex-col items-center justify-center gap-3 bg-[#F2F2F2] px-8 text-center">
        <div className="grid size-16 place-items-center rounded-full bg-[#202020] text-white">
          <svg viewBox="0 0 24 24" className="size-8" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="m5 12.5 4.5 4.5L19 7.5" /></svg>
        </div>
        <h1 className="text-2xl font-bold text-[#202020]">Order placed</h1>
        <p className="text-sm text-[#787878]">We’ll send delivery updates as soon as your furniture ships.</p>
        <Link to="/home" className="mt-4 w-full rounded-full bg-[#202020] py-5 text-xl font-semibold text-white shadow-[0px_8px_16px_0px_#0000001f]">
          Back to home
        </Link>
      </div>
    );
  }

  return (
    <div className="flex min-h-dvh flex-col bg-[#F2F2F2] pt-10">
      <div className="px-5">
        <DetailsHeader
          title="My Cart"
          right={
            <div className="relative">
              <IconButton label="Cart options" onClick={() => setMenu((m) => !m)}>
                <img src={myCart.icon} alt="" className="size-6" />
              </IconButton>
              {menu && (
                <button
                  type="button"
                  onClick={() => { clearCart(); setMenu(false); }}
                  className="absolute top-14 right-0 z-10 rounded-2xl bg-white px-4 py-3 text-sm font-medium whitespace-nowrap shadow-[0px_8px_16px_0px_#0000001f]"
                >
                  Clear cart
                </button>
              )}
            </div>
          }
        />
      </div>

      {lines.length === 0 ? (
        <div className="flex flex-1 flex-col items-center justify-center gap-2 px-8 pb-24 text-center">
          <h2 className="text-xl font-bold text-[#202020]">Your cart is empty</h2>
          <p className="text-sm text-[#787878]">Pick a piece you like and it will show up here.</p>
          <Link to="/shop" className="mt-4 rounded-full bg-[#202020] px-8 py-3.5 text-base font-semibold text-white shadow-[0px_8px_16px_0px_#0000001f]">
            Browse furniture
          </Link>
        </div>
      ) : (
        <>
          <ul className="flex flex-1 flex-col gap-4 px-5 py-6">
            {lines.map((l) => {
              const p = getProduct(l.id)!;
              const hex = colors.find((c) => c.name === l.color)?.hex;
              return (
                <li key={`${l.id}:${l.color}`} className="flex items-center gap-4 rounded-2xl bg-white p-3 shadow-[0px_8px_16px_0px_#0000000f]">
                  <Link to={`/product/${p.id}`} className="block size-24 shrink-0">
                    <img src={p.srcSet.split(" ")[0]} alt={p.name} width={96} height={96} loading="lazy" decoding="async" className="size-full object-contain" />
                  </Link>
                  <div className="min-w-0 flex-1">
                    <h2 className="flex items-center gap-2 text-base font-semibold text-[#202020]">
                      <span className="truncate">{p.name}</span>
                      <span title={l.color} style={{ backgroundColor: hex }} className="size-2.5 shrink-0 rounded-full" />
                    </h2>
                    <p className="text-base text-[#787878]">{money(p.price)}</p>
                    <div className="mt-2"><QtyStepper value={l.qty} onChange={(q) => setQty(l.id, l.color, q)} /></div>
                  </div>
                  <button type="button" aria-label={`Remove ${p.name}`} onClick={() => remove(l.id, l.color)} className="self-start p-2 text-[#202020]">
                    <svg viewBox="0 0 16 16" className="size-3" aria-hidden="true"><path d="m3 3 10 10M13 3 3 13" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" /></svg>
                  </button>
                </li>
              );
            })}
          </ul>

          <section aria-label="Order summary" className="rounded-t-[40px] bg-white px-6 pt-6 pb-6 shadow-[0px_-8px_24px_0px_#0000000a]">
            <div className="space-y-1">
              <Row label="Sub total" value={money(subtotal)} />
              <Row label="Delivery" value={money(DELIVERY)} />
              <Row label="Discount" value={`- ${money(DISCOUNT)}`} />
            </div>
            <Row label="Total" value={money(total)} bold />
            <Button className="mt-6" disabled={count === 0} onClick={() => { clearCart(); setOrdered(true); }}>
              Checkout
            </Button>
          </section>
        </>
      )}
    </div>
  );
};

export default Cart;
