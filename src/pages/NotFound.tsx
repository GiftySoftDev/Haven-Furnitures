import { Link } from "react-router-dom";

const NotFound = () => (
  <div className="flex min-h-dvh flex-col items-center justify-center gap-2 bg-[#F2F2F2] px-8 text-center">
    <h1 className="text-2xl font-bold text-[#202020]">We couldn’t find that page</h1>
    <p className="text-sm text-[#787878]">The piece may have been removed, or the link is wrong.</p>
    <Link to="/home" className="mt-4 rounded-full bg-[#202020] px-8 py-3.5 text-base font-semibold text-white">Back to home</Link>
  </div>
);

export default NotFound;
