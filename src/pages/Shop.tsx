import { useSearchParams } from "react-router-dom";
import DetailsHeader from "../components/ui/DetailsHeader";
import ProductCard from "../components/product/ProductCard";
import { categories, products } from "../data/data";

const Shop = () => {
  const [params, setParams] = useSearchParams();
  const category = params.get("category") ?? "";
  const q = params.get("q") ?? "";

  const update = (key: string, value: string) => {
    const next = new URLSearchParams(params);
    if (value) next.set(key, value); else next.delete(key);
    setParams(next, { replace: true });
  };

  const shown = products.filter(
    (p) => (!category || p.category === category) && p.name.toLowerCase().includes(q.trim().toLowerCase()),
  );

  return (
    <div className="min-h-dvh bg-[#F2F2F2] px-5 pt-10 pb-28">
      <DetailsHeader title="Shop" />
      <input
        type="search"
        value={q}
        onChange={(e) => update("q", e.target.value)}
        placeholder="Search furniture"
        aria-label="Search furniture"
        className="mt-6 w-full rounded-full bg-white px-5 py-3.5 text-base shadow-[0px_8px_16px_0px_#0000000f] outline-none placeholder:text-[#B1B1B1]"
      />
      <div className="-mx-5 mt-4 flex gap-2.5 overflow-x-auto px-5 pb-2 [&::-webkit-scrollbar]:hidden">
        {[{ id: "", name: "All" }, ...categories].map((c) => (
          <button
            key={c.id}
            type="button"
            aria-pressed={category === c.id}
            onClick={() => update("category", c.id)}
            className={`shrink-0 rounded-full px-5 py-2.5 text-sm font-medium shadow-[0px_4px_8px_0px_#0000000f] ${
              category === c.id ? "bg-[#202020] text-white" : "bg-white text-[#202020]"
            }`}
          >
            {c.name}
          </button>
        ))}
      </div>
      {shown.length === 0 ? (
        <p className="mt-16 text-center text-sm text-[#787878]">No pieces match. Try a different category or search.</p>
      ) : (
        <div className="mt-4 grid grid-cols-2 gap-4">
          {shown.map((p) => <ProductCard key={p.id} product={p} />)}
        </div>
      )}
    </div>
  );
};

export default Shop;
