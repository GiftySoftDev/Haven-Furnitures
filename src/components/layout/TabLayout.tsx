import { Outlet } from "react-router-dom";
import BottomNav from "./BottomNav";

const TabLayout = () => (
  <>
    <Outlet />
    <div className="pointer-events-none fixed inset-x-0 bottom-4 z-30 flex justify-center px-5">
      <div className="pointer-events-auto w-full max-w-115 min-w-[320px]">
        <BottomNav />
      </div>
    </div>
  </>
);

export default TabLayout;
