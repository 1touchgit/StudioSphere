import React, { Suspense } from "react";
import { Outlet } from "react-router-dom";
import Loading from "../components/atoms/animations/LoadingSpin";
import LanguageSelector from "components/atoms/LanguageSelector";

export default function AuthLayout() {
  return (
    <div className="h-screen w-screen grid place-items-center bg-gray-100 dark:bg-gray-800 bg-[url('assets/images/SLIDE_01.jpg')] dark:bg-[url('assets/images/bg-dark.jpg')] bg-cover bg-center text-neutral font-roboto">
      <div className="relative grid place-items-center w-full h-full p-6 bg-gray-800/50 backdrop-blur-[2px]">
          {/* <div
            dir="ltr"
            className="absolute top-0 right-10 flex items-center gap-2 py-3"
          >
            <LanguageSelector />
          </div> */}
          <Suspense fallback={<Loading />}>
            <Outlet />
          </Suspense>
      </div>
    </div>
  );
}
