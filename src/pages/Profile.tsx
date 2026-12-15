import { Link } from "react-router-dom";
import DetailsHeader from "../components/ui/DetailsHeader";
import { userProfile } from "../data/data";
import { useStore } from "../store";

const Profile = () => {
  const { count, favorites, reset } = useStore();
  const rows = [
    { to: "/cart", label: "My cart", value: `${count} ${count === 1 ? "item" : "items"}` },
    { to: "/favorites", label: "Favorites", value: `${favorites.length} saved` },
    { to: "/shop", label: "Browse furniture", value: "" },
  ];
  return (
    <div className="min-h-dvh bg-[#F2F2F2] px-5 pt-10 pb-28">
      <DetailsHeader title="Profile" back={false} />
      <div className="mt-8 flex flex-col items-center gap-3">
        <img src={userProfile.avatar} alt="" width={96} height={96} className="size-24 rounded-full object-cover shadow-[0px_8px_16px_0px_#0000001f]" />
        <h2 className="text-xl font-bold text-[#202020]">{userProfile.name}</h2>
      </div>
      <ul className="mt-8 overflow-hidden rounded-3xl bg-white shadow-[0px_8px_16px_0px_#0000000f]">
        {rows.map((r) => (
          <li key={r.to} className="border-b border-[#F2F2F2] last:border-0">
            <Link to={r.to} className="flex items-center justify-between px-5 py-4 text-base font-medium text-[#202020]">
              {r.label}
              <span className="text-sm font-normal text-[#787878]">{r.value}</span>
            </Link>
          </li>
        ))}
      </ul>
      <button type="button" onClick={reset} className="mt-6 w-full rounded-full bg-white py-4 text-base font-semibold text-[#202020] shadow-[0px_8px_16px_0px_#0000000f]">
        Clear cart and favorites
      </button>
    </div>
  );
};

export default Profile;
