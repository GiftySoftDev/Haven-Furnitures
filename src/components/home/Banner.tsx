import { heroBanner } from "../../data/data";

interface BannerProps {
  onShopNow?: () => void;
}

const Banner = ({ onShopNow }: BannerProps) => {
  return (
    <section className="relative mt-6 pt-6">
      {/* Card container */}
      <div className="relative flex min-h-38 flex-col justify-center rounded-3xl bg-linear-to-r from-[#B1B1B1] to-[#E3E3E3] px-6 py-6 shadow-[0px_8px_16px_0px_#0000001f]">
        <div className="z-10 max-w-[55%] text-left">
          <div className="text-[#202020]">
            <p className="text-[14px] font-semibold">{heroBanner.eyebrow}</p>
            <h2 className="mt-0.5 text-[20px] leading-tight font-semibold ">
              {heroBanner.title}
            </h2>
            <p className="mt-1 text-[14px] font-semibold">
              {heroBanner.subtitle}
            </p>
          </div>

          <button
            type="button"
            onClick={onShopNow}
            className="mt-2 rounded-full bg-[#202020] px-6 py-2.5   text-xs font-medium text-white shadow-[0px_8px_16px_0px_#0000001f] transition-transform hover:bg-neutral-800 active:scale-95"
          >
            {heroBanner.ctaText}
          </button>
        </div>
      </div>

      {/* Overlapping chair & coffee table cutout */}
      <img
        src={heroBanner.image}
        alt={heroBanner.title}
        decoding="async"
        className="pointer-events-none absolute -right-3 bottom-0 z-20 h-62 w-56 max-w-none -scale-x-100 object-contain drop-shadow-md"
      />
    </section>
  );
};

export default Banner;
