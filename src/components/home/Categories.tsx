import { useState } from "react";
import { categories } from "../../data/data";

interface CategoriesProps {
  onSelectCategory?: (categoryId: string) => void;
  onSeeMore?: () => void;
}

const Categories = ({ onSelectCategory, onSeeMore }: CategoriesProps) => {
  const [activeId, setActiveId] = useState<string>(categories[0].id);

  const handleSelect = (id: string) => {
    setActiveId(id);
    onSelectCategory?.(id);
  };

  return (
    <section className="mt-7">
      {/* Header row */}
      <div className="flex items-center justify-between">
        <h2 className="text-xl font-bold text-[#202020]">Categories</h2>
        <button
          type="button"
          onClick={onSeeMore}
          className="  text-xs font-medium text-[#8C8C8C] transition-colors hover:text-[#202020]"
        >
          See more
        </button>
      </div>

      {/* Horizontal pill/circle list */}
      <div className="-mx-5 mt-4 flex items-center gap-3.5 overflow-x-auto px-5 pb-5 scrollbar-none [&::-webkit-scrollbar]:hidden">
        {categories.map((cat, index) => {
          const isActive = cat.id === activeId;

          return (
            <button
              key={cat.id}
              type="button"
              onClick={() => handleSelect(cat.id)}
              className={`flex shrink-0 items-center justify-center rounded-full shadow-[0px_8px_16px_0px_#0000001f] transition-all ${
                isActive
                  ? "h-12 gap-2 bg-[#202020] px-3.5 text-white"
                  : "h-13 w-13 bg-white text-[#202020] hover:bg-neutral-50"
              }`}
            >
              <img
                src={cat.icon}
                alt={cat.name}
                className={`object-contain ${
                  isActive
                    ? "h-8 w-10 brightness-0 invert"
                    : `h-8 w-8 ${index === 0 ? "brightness-0" : ""}`
                }`}
              />
              {isActive && (
                <span className="text-base font-medium whitespace-nowrap">
                  {cat.name}
                </span>
              )}
            </button>
          );
        })}
      </div>
    </section>
  );
};

export default Categories;
