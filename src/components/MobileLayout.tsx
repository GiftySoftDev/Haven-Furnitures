import { Outlet } from "react-router-dom";

const MobileLayout = () => {
  return (
    <div className="flex min-h-dvh w-full justify-center bg-neutral-100">
      <main className="flex min-h-dvh w-full min-w-[320px] max-w-125 flex-col md:bg-white md:px-5 md:py-6 md:shadow-sm">
        <Outlet />
      </main>
    </div>
  );
};
export default MobileLayout;
