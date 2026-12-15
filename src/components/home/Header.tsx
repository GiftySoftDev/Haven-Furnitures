import { userProfile } from "../../data/data";
import searchIcon from "../../assets/icons/search-icon.svg";

interface HeaderProps {
  onSearchClick?: () => void;
}

const Header = ({ onSearchClick }: HeaderProps) => {
  return (
    <header className="flex items-center justify-between">
      <div className="flex items-center gap-3.5">
        <img
          src={userProfile.avatar}
          alt="User profile"
          width={48}
          height={48}
          className="h-12 w-12 rounded-full object-cover shadow-xs"
        />
        <h1 className="whitespace-pre-line text-[14px] leading-snug font-medium text-[#202020]">
          {userProfile.greeting}
        </h1>
      </div>
      <button
        type="button"
        onClick={onSearchClick}
        aria-label="Search furniture"
        className="flex h-8 w-8 items-center justify-center rounded-full bg-white text-[#202020] shadow-[0px_8px_16px_0px_#0000001f] transition-transform active:scale-95"
      >
        <img src={searchIcon} alt="" className="h-4.5 w-4.5 object-contain" />
      </button>
    </header>
  );
};

export default Header;
