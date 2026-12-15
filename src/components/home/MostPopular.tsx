import { Link } from "react-router-dom";
import { popularProducts } from "../../data/data";
import type { Product } from "../../types";

interface MostPopularProps {
  products?: Product[];
  onAddToCart?: (product: Product) => void;
}

const MostPopular = ({
  products = popularProducts,
  onAddToCart,
}: MostPopularProps) => {
  return (
    <section className="mt-6">
      <h2 className="text-xl font-bold text-[#202020]">Most Popular</h2>

      <div className="grid grid-cols-2 items-end gap-4">
        {products.map((product, index) => (
          <article key={product.id} className="relative flex flex-col">
            <Link to={`/product/${product.id}`} aria-label={product.name} className="absolute inset-0 z-20 rounded-[22px]" />
            {/* Overlapping Chair Cutout */}
            <div className="pointer-events-none relative z-10 -mb-28 flex h-52 w-full items-end justify-center">
              <img
                src={product.image}
                srcSet={product.srcSet}
                sizes="(min-width: 500px) 220px, 45vw"
                alt={product.name}
                loading="lazy"
                decoding="async"
                className={`h-full w-full origin-bottom object-contain object-bottom drop-shadow-sm ${
                  index === 0 ? "scale-110" : "scale-105"
                }`}
              />
            </div>

            {/* White Card Base */}
            <div className="flex flex-1 flex-col justify-end rounded-[22px] bg-white px-4 pt-28.5 pb-4 text-left shadow-xs">
              <h3 className="truncate text-base font-semibold text-[#202020]">
                {product.name}
              </h3>
              <p className="text-xs text-[#787878]">{product.subtitle}</p>

              <div className="mt-0.5 flex items-center justify-between">
                <span className="text-[14px] font-semibold text-[#202020]">
                  ${product.price.toFixed(2)}
                </span>

                <button
                  type="button"
                  onClick={() => onAddToCart?.(product)}
                  aria-label={`Add ${product.name} to cart`}
                  className="relative z-30 flex h-9 w-9 items-center justify-center rounded-full bg-[#202020] text-white shadow-[0px_8px_16px_0px_#0000001f] transition-transform hover:bg-neutral-800 active:scale-95"
                >
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth={1.8}
                    className="h-4 w-4"
                  >
                    <circle cx="9" cy="20" r="1.2" />
                    <circle cx="17" cy="20" r="1.2" />
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      d="M3 4h2l2.4 10.2a1 1 0 0 0 1 .8h8.8a1 1 0 0 0 .97-.76L20 7H6"
                    />
                  </svg>
                </button>
              </div>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
};

export default MostPopular;
