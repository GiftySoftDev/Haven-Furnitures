import type { ReactNode } from "react";
import { useNavigate } from "react-router-dom";
import { details } from "../../data/data";

const circle =
  "grid size-12 shrink-0 place-items-center rounded-full bg-white shadow-[0px_8px_16px_0px_#0000001f] transition-transform active:scale-95";

export const IconButton = ({
  label,
  onClick,
  children,
  pressed,
}: {
  label: string;
  onClick?: () => void;
  children: ReactNode;
  pressed?: boolean;
}) => (
  <button type="button" aria-label={label} aria-pressed={pressed} onClick={onClick} className={circle}>
    {children}
  </button>
);

export const HeartIcon = ({ filled = false, className = "size-6" }) => (
  <svg viewBox="0 0 24 24" className={className} fill={filled ? "#E5484D" : "none"} aria-hidden="true">
    <path
      d="M12.62 20.81c-.34.12-.9.12-1.24 0C8.48 19.82 2 15.69 2 8.69 2 5.6 4.49 3.1 7.56 3.1c1.82 0 3.43.88 4.44 2.24 1.01-1.36 2.63-2.24 4.44-2.24C19.51 3.1 22 5.6 22 8.69c0 7-6.48 11.13-9.38 12.12Z"
      stroke={filled ? "#E5484D" : "#202020"}
      strokeWidth="1.5"
      strokeLinecap="round"
      strokeLinejoin="round"
    />
  </svg>
);

interface Props {
  title: string;
  right?: ReactNode;
  /** Pass false on top-level tab pages that have nothing to go back to */
  back?: boolean;
}

const DetailsHeader = ({ title, right, back = true }: Props) => {
  const navigate = useNavigate();
  const goBack = () => (window.history.state?.idx > 0 ? navigate(-1) : navigate("/home"));
  return (
    <header className="grid grid-cols-[3rem_1fr_3rem] items-center">
      {back ? (
        <IconButton label="Go back" onClick={goBack}>
          <img src={details.backIcon} alt="" className="size-6" />
        </IconButton>
      ) : (
        <span />
      )}
      <h1 className="text-center text-lg font-semibold text-[#202020]">{title}</h1>
      {right ?? <span />}
    </header>
  );
};

export default DetailsHeader;
