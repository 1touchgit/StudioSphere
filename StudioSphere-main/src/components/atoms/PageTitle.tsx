import React from "react";
import { useLocation } from "react-router-dom";

export default function PageTitle({ title }: any) {
  const location = useLocation();

  return (
    <div className="relative grid p-6 -mt-[88px] w-screen h-[500px] text-neutral2 dark:text-neutral bg-gray-800 overflow-hidden">
      <div className="z-10 absolute top-0 left-0 w-full h-full bg-[url('assets/images/inner_HEADER_02.jpg')] bg-cover bg-center animate-zoomIn duration-300"></div>
      <div className="z-10 absolute top-0 left-0 w-full h-full bg-black/70 backdrop-blur-[2px]"></div>
      <div className="z-20 grid place-items-center my-auto gap-6 pt-10">
        <h1 className="text-5xl font-extrabold font-poppins">{title}</h1>
        <div className="flex items-center gap-6 font-bold">
          {location.pathname.split("/").map((item: any, index: number) => {
            if (index === 0) {
              return (
                <>
                  <span className="text-primary uppercase">Home</span>
                  <div className="">|</div>
                </>
              );
            } else if (index != location.pathname.split("/").length - 1) {
              return (
                <>
                  <span className="text-primary uppercase">{item}</span>
                  <div className="">|</div>
                </>
              );
            } else return <span className="uppercase">{item.replaceAll("%20"," ")}</span>;
          })}
        </div>
      </div>
    </div>
  );
}
