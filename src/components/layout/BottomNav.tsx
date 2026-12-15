import type { ReactNode } from "react";
import { NavLink } from "react-router-dom";
import { useStore } from "../../store";

const svg = (children: ReactNode) => (
  <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.8} strokeLinecap="round" strokeLinejoin="round" className="h-5 w-5" aria-hidden="true">
    {children}
  </svg>
);

const items = [
  { to: "/home", label: "Home", icon: svg(<path d="M3 10.5 12 3l9 7.5V20a1 1 0 0 1-1 1h-5v-6H9v6H4a1 1 0 0 1-1-1v-9.5Z" />) },
  { to: "/cart", label: "Cart", icon: svg(<><circle cx="9" cy="20" r="1.2" /><circle cx="17" cy="20" r="1.2" /><path d="M3 4h2l2.4 10.2a1 1 0 0 0 1 .8h8.8a1 1 0 0 0 .97-.76L20 7H6" /></>) },
  { to: "/favorites", label: "Favorite", icon: svg(<path d="M12 20.5s-7.5-4.8-9.2-9.2C1.4 7.7 4 4.5 7.5 4.5c2 0 3.6 1 4.5 2.5.9-1.5 2.5-2.5 4.5-2.5 3.5 0 6.1 3.2 4.7 6.8-1.7 4.4-9.2 9.2-9.2 9.2Z" />) },
  { to: "/profile", label: "Profile", icon: svg(<><circle cx="12" cy="8" r="4" /><path d="M4.5 20c1.4-3.6 4.4-5.5 7.5-5.5s6.1 1.9 7.5 5.5" /></>) },
];

const BottomNav = () => {
  const { count } = useStore();
  return (
    <nav aria-label="Main" className="flex w-full items-center justify-around rounded-full bg-white px-4 py-3.5 shadow-[0px_8px_16px_0px_#0000001f]">
      {items.map((item) => (
        <NavLink
          key={item.to}
          to={item.to}
          className={({ isActive }) =>
            `relative flex flex-col items-center gap-1 transition-colors ${isActive ? "text-[#202020]" : "text-[#B5B5B5] hover:text-[#666666]"}`
          }
        >
          {({ isActive }) => (
            <>
              {item.icon}
              {item.to === "/cart" && count > 0 && (
                <span className="absolute -top-1.5 left-3 grid min-w-4 place-items-center rounded-full bg-[#202020] px-1 text-[10px] leading-4 font-semibold text-white">
                  {count}
                </span>
              )}
              <span className={`text-[11px] ${isActive ? "font-semibold" : "font-normal"}`}>{item.label}</span>
            </>
          )}
        </NavLink>
      ))}
    </nav>
  );
};

export default BottomNav;
