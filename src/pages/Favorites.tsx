import { Link } from "react-router-dom";
import DetailsHeader from "../components/ui/DetailsHeader";
import ProductCard from "../components/product/ProductCard";
import { products } from "../data/data";
import { useStore } from "../store";

const Favorites = () => {
  const { favorites } = useStore();
  const saved = products.filter((p) => favorites.includes(p.id));
  return (
    <div className="min-h-dvh bg-[#F2F2F2] px-5 pt-10 pb-28">
      <DetailsHeader title="Favorites" back={false} />
      {saved.length === 0 ? (
        <div className="mt-24 flex flex-col items-center gap-2 text-center">
          <h2 className="text-xl font-bold text-[#202020]">Nothing saved yet</h2>
          <p className="text-sm text-[#787878]">Tap the heart on any piece to keep it here.</p>
          <Link to="/shop" className="mt-4 rounded-full bg-[#202020] px-8 py-3.5 text-base font-semibold text-white shadow-[0px_8px_16px_0px_#0000001f]">
            Browse furniture
          </Link>
        </div>
      ) : (
        <div className="mt-6 grid grid-cols-2 gap-4">
          {saved.map((p) => <ProductCard key={p.id} product={p} />)}
        </div>
      )}
    </div>
  );
};

export default Favorites;
