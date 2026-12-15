import { Link } from "react-router-dom";
import type { Product } from "../../types";
import { money, useStore } from "../../store";
import { HeartIcon } from "../ui/DetailsHeader";

const ProductCard = ({ product }: { product: Product }) => {
  const { favorites, toggleFavorite } = useStore();
  const liked = favorites.includes(product.id);
  return (
    <article className="relative rounded-[22px] bg-white p-3 shadow-xs">
      <Link to={`/product/${product.id}`} className="block">
        <div className="aspect-square rounded-2xl bg-linear-to-b from-[#F2F2F2] to-[#E3E3E3]">
          <img
            src={product.image}
            srcSet={product.srcSet}
            sizes="(min-width: 500px) 220px, 45vw"
            alt={product.name}
            loading="lazy"
            decoding="async"
            className="size-full object-contain p-1"
          />
        </div>
        <h3 className="mt-3 truncate text-base font-semibold text-[#202020]">{product.name}</h3>
        <p className="text-xs text-[#787878]">{product.subtitle}</p>
        <p className="mt-0.5 text-sm font-semibold text-[#202020]">{money(product.price)}</p>
      </Link>
      <button
        type="button"
        aria-label={liked ? `Remove ${product.name} from favorites` : `Save ${product.name} to favorites`}
        aria-pressed={liked}
        onClick={() => toggleFavorite(product.id)}
        className="absolute top-5 right-5 grid size-8 place-items-center rounded-full bg-white shadow-[0px_4px_8px_0px_#0000001f] transition-transform active:scale-90"
      >
        <HeartIcon filled={liked} className="size-4" />
      </button>
    </article>
  );
};

export default ProductCard;
