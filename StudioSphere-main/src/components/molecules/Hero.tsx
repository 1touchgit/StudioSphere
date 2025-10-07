import Button from "components/ui/Button";
import Input from "components/ui/Input";
import AppContext from "context/AppContext";
import { ChangeEvent, useContext } from "react";
import { useNavigate } from "react-router-dom";

export default function Hero() {
  const navigate = useNavigate();
  const { filters, setFilters } = useContext(AppContext);

  return (
    <div className="relative grid p-6 -mt-[88px] w-screen h-screen text-neutral2 dark:text-neutral bg-gray-800 overflow-hidden">
      <div className="z-10 absolute top-0 left-0 w-full h-full bg-[url('assets/images/SLIDE_03.jpg')] bg-cover bg-center animate-zoomIn duration-300"></div>
      <div className="z-10 absolute top-0 left-0 w-full h-full bg-gray-800/50 backdrop-blur-[2px]"></div>
      <div className="z-40 absolute flex items-center h-screen pl-10">
        <div className="grid gap-6 hover:bg-white/10 rounded-full shadow-lg p-5 text-neutral2">
          <a
            target="_blank"
            href={""}
            className="hover:text-primary text-xl duration-75"
          >
            <i className="fa-brands fa-facebook"></i>
          </a>
          <a
            target="_blank"
            href={""}
            className="hover:text-primary text-xl duration-75"
          >
            <i className="fa-brands fa-linkedin-in"></i>
          </a>
          <a
            target="_blank"
            href={""}
            className="hover:text-primary text-xl duration-75"
          >
            <i className="fa-brands fa-whatsapp"></i>
          </a>
          <a
            target="_blank"
            href={""}
            className="hover:text-primary text-xl duration-75"
          >
            <i className="fa-solid fa-square-phone"></i>
          </a>
          <a
            target="_blank"
            href={""}
            className="hover:text-primary text-xl duration-75"
          >
            <i className="fa-brands fa-github"></i>
          </a>
        </div>
      </div>
      <div className="z-20 grid md:grid-cols-2 gap-3 px-6 md:px-40">
        <div className="grid my-auto">
          <div className="grid">
            <span className="font-helvetica text-[16vh] font-extrabold text-gray-800/0 font-outline">
              Recording
            </span>
            <span className="font-helvetica text-[16vh] font-extrabold -mt-16">
              Studios
            </span>
          </div>
          <p className="">
            Lorem Ipsum is simply dummy text of the printing and typesetting
            industry, it has been the industry's standard dummy text ever since
            the 1500s
          </p>
          <div className="flex items-center mt-12">
            {/* <Input
              type={"text"}
              name={""}
              placeholder={""}
              onChange={function (e: ChangeEvent<HTMLInputElement>): void {
                throw new Error("Function not implemented.");
              }}
              className={""}
            /> */}
            <Button
              isAction
              size="lg"
              className="mr-auto"
              onClick={() => navigate("/browse")}
            >
              Explore More
            </Button>
          </div>
        </div>
        <div className="relative bg-white/10 shadow-lg rounded-2xl my-20 mt-36 ml-36 -mr-6 grid place-items-center">
          <span className="absolute -top-3 px-6 py-2 bg-primary rounded-full font-bold">
            Find your studio
          </span>
          <div className="grid gap-6 w-full px-20">
            {/* Location */}
            <div className="grid gap-3 px-6">
              <h3 className="font-semibold">Location :</h3>
              <div className="grid gap-3 px-6">
                <Input
                  type={"text"}
                  name={""}
                  placeholder={"Your City"}
                  onChange={function (e: ChangeEvent<HTMLInputElement>): void {
                    setFilters({ ...filters, user_location: e.target.value });
                  }}
                  value={filters.user_location}
                  className={"text-neutral"}
                />
                {/* <Input
                  type={"text"}
                  name={""}
                  placeholder={"Zip Code"}
                  onChange={function (e: ChangeEvent<HTMLInputElement>): void {
                    throw new Error("Function not implemented.");
                  }}
                  className={""}
                /> */}
              </div>
            </div>
            {/* Price */}
            <div className="grid mb-auto gap-2 px-6">
              <h3 className="font-semibold">Price Range :</h3>
              <div className="px-6">
                <div className="grid grid-cols-4 bg-gray-100 rounded-full shadow-lg divide-x-2 divide-primary py-2 px-3 text-neutral">
                  <button
                    onClick={() => setFilters({ ...filters, price: "$" })}
                    className={`${
                      filters.price === "$"
                        ? "bg-primary text-neutral2"
                        : "hover:text-primary"
                    }`}
                  >
                    $
                  </button>
                  <button
                    onClick={() => setFilters({ ...filters, price: "$$" })}
                    className={`${
                      filters.price === "$$"
                        ? "bg-primary text-neutral2"
                        : "hover:text-primary"
                    }`}
                  >
                    $$
                  </button>
                  <button
                    onClick={() => setFilters({ ...filters, price: "$$$" })}
                    className={`${
                      filters.price === "$$$"
                        ? "bg-primary text-neutral2"
                        : "hover:text-primary"
                    }`}
                  >
                    $$$
                  </button>
                  <button
                    onClick={() => setFilters({ ...filters, price: "$$$$" })}
                    className={`${
                      filters.price === "$$$$"
                        ? "bg-primary text-neutral2"
                        : "hover:text-primary"
                    }`}
                  >
                    $$$$
                  </button>
                </div>
              </div>
            </div>
            <Button
              isAction
              size="md"
              className="mt-6"
              onClick={() => navigate("/browse")}
            >
              <i className="fa-solid fa-magnifying-glass"></i>
              Look Up
            </Button>
          </div>
        </div>
      </div>
    </div>
  );
}
