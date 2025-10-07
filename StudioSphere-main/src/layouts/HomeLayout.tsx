import { Suspense, useEffect } from "react";
import { Outlet, useLocation } from "react-router-dom";
import Loading from "../components/atoms/animations/LoadingSpin";
import Navbar from "components/Navbar";
import Footer from "components/Footer";

export default function HomeLayout() {
  const { pathname } = useLocation();
  useEffect(() => {
    window.scrollTo(0, 0);
  }, [pathname]);

  return (
    <div className="grid place-items-center bg-gray-100 dark:bg-gray-800 text-neutral font-roboto">
      <div className="flex flex-col h-full w-full bg-white/50 dark:bg-black/30 backdrop-blur-lg">
        <Navbar />
        <div className="grid place-items-center w-full">
          <Suspense
            fallback={
              <div className="w-screen h-screen -mt-[88px] grid place-items-center bg-gray-800">
                <Loading />
              </div>
            }
          >
            <Outlet />
          </Suspense>
        </div>
        <Footer />
      </div>
    </div>
  );
}
