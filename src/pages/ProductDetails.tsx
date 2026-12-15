import { useState } from "react";
import { Link, useNavigate, useParams } from "react-router-dom";
import DetailsHeader, { HeartIcon, IconButton } from "../components/ui/DetailsHeader";
import QtyStepper from "../components/ui/QtyStepper";
import Button from "../components/ui/Button";
import { colors, getProduct } from "../data/data";
import { money, useStore } from "../store";
import NotFound from "./NotFound";

const ProductDetails = () => {
  const { id } = useParams();
  const product = getProduct(id);
  const navigate = useNavigate();
  const { add, favorites, toggleFavorite } = useStore();
  const [qty, setQty] = useState(1);
  const [color, setColor] = useState(colors[0].name);

  if (!product) return <NotFound />;
  const liked = favorites.includes(product.id);

  return (
    <div className="flex min-h-dvh flex-col bg-[#F2F2F2] px-5 pt-10 pb-6">
      <DetailsHeader
        title="Details"
        right={
          <IconButton
            label={liked ? "Remove from favorites" : "Save to favorites"}
            pressed={liked}
            onClick={() => toggleFavorite(product.id)}
          >
            <HeartIcon filled={liked} />
          </IconButton>
        }
      />

      <div className="relative mx-auto mt-4 h-96 w-[52%] rounded-3xl bg-linear-to-b from-[#E8E8E8] to-[#B1B1B1]">
        <img
          src={product.image}
          srcSet={product.srcSet}
          sizes="(min-width: 500px) 480px, 100vw"
          alt={product.name}
          fetchPriority="high"
          decoding="async"
          className="absolute -inset-x-[45%] -inset-y-[8%] h-[116%] w-[190%] max-w-none object-contain drop-shadow-md"
        />
      </div>

      <section className="mt-6 flex items-center justify-between gap-3">
        <h2 className="text-[22px] leading-tight font-semibold text-[#202020]">{product.name}</h2>
        <QtyStepper value={qty} onChange={setQty} />
      </section>
      <p className="mt-3 text-sm leading-relaxed text-[#787878]">{product.description}</p>

      <section className="mt-5" aria-labelledby="colors">
        <h3 id="colors" className="text-xl font-semibold text-[#202020]">Colors</h3>
        <div role="radiogroup" aria-label="Color" className="mt-3 flex gap-3.5">
          {colors.map((c) => (
            <button
              key={c.name}
              type="button"
              role="radio"
              aria-checked={color === c.name}
              aria-label={c.name}
              onClick={() => setColor(c.name)}
              style={{ backgroundColor: c.hex }}
              className={`size-10 rounded-full shadow-[0px_8px_16px_0px_#0000001f] transition-shadow ${
                color === c.name ? "ring-2 ring-[#202020] ring-offset-2 ring-offset-[#F2F2F2]" : ""
              }`}
            />
          ))}
        </div>
      </section>

      <div className="mt-auto flex items-center gap-6 pt-8">
        <div>
          <p className="text-base text-[#787878]">Price</p>
          <p className="text-2xl font-bold text-[#202020] tabular-nums">{money(product.price * qty)}</p>
        </div>
        <Button
          className="flex-1"
          onClick={() => {
            add(product.id, color, qty);
            navigate("/cart");
          }}
        >
          Buy Now
        </Button>
      </div>
      <Link to="/shop" className="sr-only focus:not-sr-only focus:mt-2 focus:text-center focus:text-sm">
        Keep browsing
      </Link>
    </div>
  );
};

export default ProductDetails;
