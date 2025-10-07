import PageTitle from "components/atoms/PageTitle";
import ProductCard from "components/atoms/ProductCard";
import Button from "components/ui/Button";
import TextArea from "components/ui/TextArea";
import AppContext from "context/AppContext";
import { Rating, Tabs } from "flowbite-react";
import { useContext, useEffect, useState } from "react";
import { Swiper, SwiperSlide } from "swiper/react";
import "swiper/css";
import "swiper/css/pagination";
// import "swiper/css/navigation";
// import "swiper/css/scrollbar";
import "swiper/css/a11y";
import "swiper/css/autoplay";
import { useLocation } from "react-router-dom";
// import { A11y, Navigation, Pagination, Scrollbar } from "swiper/react";

export default function ProductDetails() {
  const { filteredStudios } = useContext(AppContext);
  const [studio, setStudio] = useState<any>(filteredStudios[2]);

  const location = useLocation();
  useEffect(() => {
    const name = location.pathname.replace("/browse/", "").replaceAll('%20',' ');
    setStudio(filteredStudios.find((x:any) => x.studio_name === name))
  }, []);

  return (
    <div className="flex flex-col h-full w-full">
      <PageTitle title={"Studio Details"} />
      <div className="z-40 grid gap-10 w-full p-6 md:p-10 md:px-20 -mt-[85px]">
        <div className="shadow-lg rounded-xl bg-gray-200 p-10">
          <div className="grid md:grid-cols-3 gap-10">
            {/* sidebar */}
            <div className="flex flex-col gap-10">
              <div className="grid gap-3">
                <div className="rounded-lg overflow-hidden">
                  <img
                    src={require(`assets/images/studios/1.jpg`)}
                    alt=""
                    className="w-full h-[300px] object-cover rounded-lg shadow-lg hover:scale-[1.5] duration-300"
                  />
                </div>
                <div className="grid grid-cols-3 gap-3">
                  {[1, 2, 3].map((item: any, index: number) => {
                    return (
                      <img
                        key={index}
                        src={require(`assets/images/studios/${item}.jpg`)}
                        alt=""
                        className="rounded-lg shadow-lg"
                      />
                    );
                  })}
                </div>
              </div>

              <div className="grid gap-6">
                <Button isAction size="lg" className="mx-6">
                  <span className="">Request Information</span>
                </Button>
                <div className="grid gap-3 border rounded-lg shadow-lg bg-gray-100 p-6">
                  <h1 className="text-xl font-extrabold text-primary">
                    Contact
                  </h1>
                  <div className="grid px-6 pt-3">
                    <div className="flex items-center justify-between gap-6">
                      <span className="font-bold text-sm">{studio?.email}</span>
                      <i className="fa-solid fa-arrow-up-right-from-square"></i>
                    </div>
                    <div className="flex items-center justify-between gap-6">
                      <span className="font-bold text-sm">
                        {studio?.phone_number}
                      </span>
                      <i className="fa-solid fa-square-phone text-lg"></i>
                    </div>
                    <div className="flex items-center justify-between gap-6">
                      <span className="font-bold text-sm">
                        {studio?.address}
                      </span>
                      <i className="fa-solid fa-location-dot text-xl"></i>
                    </div>
                    <div className="flex items-center justify-between gap-6">
                      <span className="font-bold text-sm">
                        {studio?.website}
                      </span>
                      <i className="fa-solid fa-globe"></i>{" "}
                    </div>
                  </div>
                  <Button onClick={() => {}} size="lg" className="">
                    <span className="">Request an edit</span>
                  </Button>
                </div>
                <div className="grid gap-3 border rounded-lg shadow-lg bg-gray-100 p-6">
                  <h1 className="text-xl font-extrabold text-primary">
                    Location
                  </h1>
                  <iframe
                    className="rounded-lg shadow-lg bg-gray-200"
                    width="100%"
                    height="100%"
                    src="https://maps.google.com/maps?width=100%25&amp;height=600&amp;hl=en&amp;q=1%20Grafton%20Street,%20Dublin,%20Ireland+(My%20Business%20Name)&amp;t=&amp;z=14&amp;ie=UTF8&amp;iwloc=B&amp;output=embed"
                  >
                    <a href="https://www.gps.ie/">gps devices</a>
                  </iframe>
                </div>
                {/* <div className="grid gap-3 border rounded-lg shadow-lg bg-gray-100 p-6">
                  <h1 className="text-xl font-extrabold text-primary">
                    Have the business call you
                  </h1>
                  <Button size="lg">
                    <span className="">Request a call</span>
                  </Button>
                </div> */}
              </div>
            </div>
            {/* main */}
            <div className="relative md:col-span-2 flex flex-col gap-6">
              {/* Rating panel */}
              <div className="absolute -top-[60px] right-10 md:col-span-2 mt-3 bg-gray-100 shadow-lg py-3 px-6 w-[270px] rounded-b-lg border-t-4 border-primary">
                <Rating className="mb-2">
                  <Rating.Star />
                  <Rating.Star />
                  <Rating.Star />
                  <Rating.Star />
                  <Rating.Star filled={false} />
                  <p className="ml-2 mb-2 text-sm font-medium text-gray-500 dark:text-gray-400">
                    (1,745 ratings)
                  </p>
                </Rating>
                {/* <p className="mb-4 text-sm font-medium text-gray-500 dark:text-gray-400">
                  1,745 global ratings
                </p> */}
                <Rating.Advanced percentFilled={70} className="mb-2">
                  5 star
                </Rating.Advanced>
                <Rating.Advanced percentFilled={17} className="mb-2">
                  4 star
                </Rating.Advanced>
                <Rating.Advanced percentFilled={8} className="mb-2">
                  3 star
                </Rating.Advanced>
                <Rating.Advanced percentFilled={4} className="mb-2">
                  2 star
                </Rating.Advanced>
                <Rating.Advanced percentFilled={1}>1 star</Rating.Advanced>
              </div>

              {/* Info */}
              <div className="grid md:grid-cols-5 items-center gap-10">
                <div className="md:col-span-5 grid gap-3 pr-20">
                  <h1 className="text-4xl font-extrabold pt-6">
                    {studio?.studio_name}
                  </h1>
                  <div className="flex items-center gap-3">
                    <div className="flex items-center text-primary gap-2">
                      <i className="fa fa-check-circle"></i>
                      <span className="font-semibold">VERIFIED</span>
                    </div>
                    <div className="flex items-center text-green-500 gap-2">
                      <i className="fa-solid fa-clock"></i>
                      <span className="font-semibold">OPEN NOW</span>
                    </div>
                  </div>
                  <div className="flex flex-wrap gap-3 pt-3">
                    {["Recording", "Production", "Social media support"].map(
                      (x: any) => {
                        return (
                          <span className="rounded-lg shadow-sm bg-gray-300 px-3 py-1 text-xs font-semibold">
                            {x}
                          </span>
                        );
                      }
                    )}
                  </div>
                </div>
              </div>

              {/* Bio */}
              <p className="pt-3">
                {/* <span className="text-lg font-semibold text-primary">
                  Bio :
                </span>{" "} */}
                {studio?.bio}
              </p>

              {/* Actions */}
              <div className="flex items-center px-10 gap-3 w-full">
                <Button isAction size="md">
                  <i className="fa-solid fa-star"></i>
                  <span className="">Add Review</span>
                </Button>
                <Button size="md">
                  <i className="fa-solid fa-share-from-square"></i>
                  <span className="">Share</span>
                </Button>
                <Button size="md">
                  <i className="fa-regular fa-bookmark"></i>
                  <span className="">Save</span>
                </Button>
              </div>

              {/* Rooms */}
              <div className="col-span-5 grid gap-6 mt-6">
                <div className="flex items-center justify-between gap-6">
                  <h1 className="text-primary text-xl font-bold">
                    Rooms & Equipements
                  </h1>
                </div>
                <div className="px-10">
                  <div className="w-full bg-white/30 p-3 rounded-lg">
                    <Tabs
                      aria-label="Tabs with icons"
                      style="underline"
                      className=""
                    >
                      {studio?.rooms.map((room: any, i: number) => {
                        return (
                          <Tabs.Item active={i === 0} title={room?.room_name}>
                            <div className="grid gap-3 px-10 py-6">
                              <p className="">
                                <span className="font-semibold pb-3 text-primary">
                                  Details :
                                </span>
                                <span className="pl-3">
                                  {room?.room_details}
                                </span>
                              </p>

                              <p className="">
                                <span className="font-semibold pb-3 text-primary">
                                  Price :
                                </span>
                                <span className="pl-3">{room?.room_price}</span>
                              </p>

                              <p className="">
                                <span className="font-semibold pb-3 text-primary">
                                  Capacity :
                                </span>
                                <span className="pl-3">
                                  {room?.room_capacity}
                                </span>
                              </p>

                              <div className="">
                                <span className="font-semibold pb-3 text-primary">
                                  Equipements :
                                </span>
                                <div className="flex flex-col pt-3 pl-6 h-[calc(100vh-30em)] overflow-auto">
                                  {Object.entries(room?.equipement_list).map(
                                    ([key, value], i) => {
                                      if (value instanceof Array) {
                                        return value.map(
                                          (item: any, i: number) => {
                                            return (
                                              <span className="font-semibold pl-5">
                                                - {item}
                                              </span>
                                            );
                                          }
                                        );
                                      } else {
                                        return (
                                          <>
                                            <div className="font-semibold">
                                              <i className="fa-solid fa-caret-right pr-2"></i>
                                              {key}
                                            </div>
                                            {Object.entries(
                                              value as Object
                                            ).map(([key, value], i) => {
                                              if (value instanceof Array) {
                                                return value.map(
                                                  (item: any, i: number) => {
                                                    return (
                                                      <span className="pl-5">
                                                        - {item}
                                                      </span>
                                                    );
                                                  }
                                                );
                                              } else {
                                                return (
                                                  <>
                                                    <div className="font-semibold pl-2">
                                                      <i className="fa-solid fa-caret-right pr-2"></i>
                                                      {key}
                                                    </div>
                                                    {Object.entries(
                                                      value as Object
                                                    ).map(([key, value], i) => {
                                                      if (
                                                        value instanceof Array
                                                      ) {
                                                        return value.map(
                                                          (
                                                            item: any,
                                                            i: number
                                                          ) => {
                                                            return (
                                                              <span className="pl-5">
                                                                - {item}
                                                              </span>
                                                            );
                                                          }
                                                        );
                                                      } else {
                                                        return (
                                                          <>
                                                            <div className="font-semibold pr-4">
                                                              <i className="fa-solid fa-caret-right pr-2"></i>
                                                              {key}
                                                            </div>
                                                            {Object.entries(
                                                              value as Object
                                                            ).map(
                                                              (
                                                                [key, value],
                                                                i
                                                              ) => {
                                                                if (
                                                                  value instanceof
                                                                  Array
                                                                ) {
                                                                  return value.map(
                                                                    (
                                                                      item: any,
                                                                      i: number
                                                                    ) => {
                                                                      return (
                                                                        <span className="pl-5">
                                                                          -{" "}
                                                                          {item}
                                                                        </span>
                                                                      );
                                                                    }
                                                                  );
                                                                } else {
                                                                  return value.map(
                                                                    (
                                                                      item: any,
                                                                      i: number
                                                                    ) => {
                                                                      return (
                                                                        <span className="pl-5">
                                                                          -{" "}
                                                                          {item}
                                                                        </span>
                                                                      );
                                                                    }
                                                                  );
                                                                }
                                                              }
                                                            )}
                                                          </>
                                                        );
                                                      }
                                                    })}
                                                  </>
                                                );
                                              }
                                            })}
                                          </>
                                        );
                                      }
                                    }
                                  )}
                                </div>
                              </div>
                            </div>
                          </Tabs.Item>
                        );
                      })}
                    </Tabs>
                  </div>
                </div>
              </div>

              {/* Location & hours */}
              {/* <div className="grid gap-6 mt-6">
                <div className="flex items-center justify-between gap-6">
                  <h1 className="text-primary text-xl font-bold">
                    Locations & Hours
                  </h1>
                </div>
                <div className="grid md:grid-cols-2 gap-10 w-full px-10">
                  <iframe
                    className="rounded-lg shadow-lg bg-gray-200"
                    width="100%"
                    height="100%"
                    src="https://maps.google.com/maps?width=100%25&amp;height=600&amp;hl=en&amp;q=1%20Grafton%20Street,%20Dublin,%20Ireland+(My%20Business%20Name)&amp;t=&amp;z=14&amp;ie=UTF8&amp;iwloc=B&amp;output=embed"
                  >
                    <a href="https://www.gps.ie/">gps devices</a>
                  </iframe>
                  <div className="grid gap-2 py-3">
                    <div className="grid grid-cols-3 gap-3">
                      <span className="font-extrabold">Mon</span>
                      <span className="font-bold -ml-12">Open 24 hours</span>
                      <span className="text-primary font-bold text-sm -ml-10">
                        ( OPEN NOW )
                      </span>
                    </div>
                    <div className="grid grid-cols-3 gap-3">
                      <span className="font-extrabold">Thu</span>
                      <span className="font-bold -ml-12">Open 24 hours</span>
                      <span className="hidden text-primary font-bold text-sm -ml-10">
                        ( OPEN NOW )
                      </span>
                    </div>
                    <div className="grid grid-cols-3 gap-3">
                      <span className="font-extrabold">Wed</span>
                      <span className="font-bold -ml-12">Open 24 hours</span>
                      <span className="hidden text-primary font-bold text-sm -ml-10">
                        ( OPEN NOW )
                      </span>
                    </div>
                    <div className="grid grid-cols-3 gap-3">
                      <span className="font-extrabold">Tue</span>
                      <span className="font-bold -ml-12">Open 24 hours</span>
                      <span className="hidden text-primary font-bold text-sm -ml-10">
                        ( OPEN NOW )
                      </span>
                    </div>
                    <div className="grid grid-cols-3 gap-3">
                      <span className="font-extrabold">Fri</span>
                      <span className="font-bold -ml-12">Open 24 hours</span>
                      <span className="hidden text-primary font-bold text-sm -ml-10">
                        ( OPEN NOW )
                      </span>
                    </div>
                    <div className="grid grid-cols-3 gap-3">
                      <span className="font-extrabold">Sat</span>
                      <span className="font-bold -ml-12">Open 24 hours</span>
                      <span className="hidden text-primary font-bold text-sm -ml-10">
                        ( OPEN NOW )
                      </span>
                    </div>
                    <div className="grid grid-cols-3 gap-3">
                      <span className="font-extrabold">Sun</span>
                      <span className="font-bold -ml-12">Open 24 hours</span>
                      <span className="hidden text-primary font-bold text-sm -ml-10">
                        ( OPEN NOW )
                      </span>
                    </div>
                  </div>
                </div>
              </div> */}

              {/* More info */}
              {/* <div className="col-span-2 grid gap-6 mt-10">
                <div className="flex items-center justify-between gap-6">
                  <h1 className="text-primary text-xl font-bold">
                    Amenities and More
                  </h1>
                </div>
                <div className="grid gap-y-3 px-6">
                  <div className="flex items-center gap-3">
                    <i className="fa-solid fa-check"></i>
                    <span className="font-semibold">
                      Accepts Credit Cards
                    </span>
                  </div>
                  <div className="flex items-center gap-3">
                    <i className="fa-solid fa-check"></i>
                    <span className="font-semibold">Offers Discount</span>
                  </div>
                  <div className="flex items-center gap-3">
                    <i className="fa-solid fa-check"></i>
                    <span className="font-semibold">Contracts Available</span>
                  </div>
                  <div className="flex items-center gap-3">
                    <i className="fa-solid fa-check"></i>
                    <span className="font-semibold">
                      Accepts Credit Cards
                    </span>
                  </div>
                </div>
              </div> */}
            </div>
          </div>

          {/* Related Studios */}
          <div className="relative grid gap-6 mt-10 border-t-2 border-primary mt-16 p-6 w-full">
            <div className="flex items-center justify-between gap-6">
              <h1 className=" absolute -top-4 bg-gray-200 text-primary text-2xl font-semibold px-3">
                Related Studios
              </h1>
            </div>
            <div className="flex items-center gap-3">
              {/* {filteredStudios.slice(0, 4).map((item: any, i: number) => {
                return <ProductCard studio={item} />;
              })} */}
              <Swiper
                className="w-[calc(100vw-20em)] px-10"
                // modules={[Navigation, Pagination, Scrollbar, A11y]}
                spaceBetween={20}
                slidesPerView={
                  window.innerWidth > 1050 ? 3 : window.innerWidth > 500 ? 2 : 1
                }
                navigation
                pagination={{
                  clickable: true,
                }}
                scrollbar={{ draggable: true }}
              >
                {filteredStudios.slice(0, 10).map((item: any, i: number) => {
                  return (
                    <SwiperSlide key={i} className="">
                      <ProductCard studio={item} />
                    </SwiperSlide>
                  );
                })}
              </Swiper>
            </div>
          </div>

          {/* Reviews & Ratings */}
          <div className="relative grid gap-6 mt-10 border-t-2 border-primary mt-16 p-6 w-full">
            <div className="flex items-center justify-between gap-6">
              <h1 className=" absolute -top-4 bg-gray-200 text-primary text-2xl font-semibold px-3">
                Reviews & Ratings
              </h1>
            </div>
            <section className="relative">
              <div className="w-full max-w-7xl px-4 md:px-5 lg:px-6 mx-auto">
                <div className="grid gap-6">
                  {/* Rating */}
                  <div className="grid grid-cols-12 px-10">
                    <div className="col-span-12 xl:col-span-4 flex items-center">
                      <div className="box flex flex-col gap-y- w-full max-xl:max-w-3xl mx-auto">
                        <div className="flex items-center w-full">
                          <p className="font-medium text-lg py-[1px] text-black mr-[2px]">
                            5
                          </p>
                          <svg
                            width="20"
                            height="20"
                            viewBox="0 0 20 20"
                            fill="none"
                            xmlns="http://www.w3.org/2000/svg"
                          >
                            <g clip-path="url(#clip0_12042_8589)">
                              <path
                                d="M9.10326 2.31699C9.47008 1.57374 10.5299 1.57374 10.8967 2.31699L12.7063 5.98347C12.8519 6.27862 13.1335 6.48319 13.4592 6.53051L17.5054 7.11846C18.3256 7.23765 18.6531 8.24562 18.0596 8.82416L15.1318 11.6781C14.8961 11.9079 14.7885 12.2389 14.8442 12.5632L15.5353 16.5931C15.6754 17.41 14.818 18.033 14.0844 17.6473L10.4653 15.7446C10.174 15.5915 9.82598 15.5915 9.53466 15.7446L5.91562 17.6473C5.18199 18.033 4.32456 17.41 4.46467 16.5931L5.15585 12.5632C5.21148 12.2389 5.10393 11.9079 4.86825 11.6781L1.94038 8.82416C1.34687 8.24562 1.67438 7.23765 2.4946 7.11846L6.54081 6.53051C6.86652 6.48319 7.14808 6.27862 7.29374 5.98347L9.10326 2.31699Z"
                                fill="#FBBF24"
                              />
                            </g>
                            <defs>
                              <clipPath id="clip0_12042_8589">
                                <rect width="20" height="20" fill="white" />
                              </clipPath>
                            </defs>
                          </svg>
                          <p className="h-2 w-full sm:min-w-[200px] rounded-[30px] bg-gray-300 ml-3 mr-3">
                            <span className="h-full w-[80%] rounded-[30px] bg-primary flex"></span>
                          </p>
                          <p className="font-medium text-sm py-[1px] text-gray-800 mr-[2px]">
                            (84)
                          </p>
                        </div>
                        <div className="flex items-center w-full">
                          <p className="font-medium text-lg py-[1px] text-black mr-[2px]">
                            4
                          </p>
                          <svg
                            width="20"
                            height="20"
                            viewBox="0 0 20 20"
                            fill="none"
                            xmlns="http://www.w3.org/2000/svg"
                          >
                            <g clip-path="url(#clip0_12042_8589)">
                              <path
                                d="M9.10326 2.31699C9.47008 1.57374 10.5299 1.57374 10.8967 2.31699L12.7063 5.98347C12.8519 6.27862 13.1335 6.48319 13.4592 6.53051L17.5054 7.11846C18.3256 7.23765 18.6531 8.24562 18.0596 8.82416L15.1318 11.6781C14.8961 11.9079 14.7885 12.2389 14.8442 12.5632L15.5353 16.5931C15.6754 17.41 14.818 18.033 14.0844 17.6473L10.4653 15.7446C10.174 15.5915 9.82598 15.5915 9.53466 15.7446L5.91562 17.6473C5.18199 18.033 4.32456 17.41 4.46467 16.5931L5.15585 12.5632C5.21148 12.2389 5.10393 11.9079 4.86825 11.6781L1.94038 8.82416C1.34687 8.24562 1.67438 7.23765 2.4946 7.11846L6.54081 6.53051C6.86652 6.48319 7.14808 6.27862 7.29374 5.98347L9.10326 2.31699Z"
                                fill="#FBBF24"
                              />
                            </g>
                            <defs>
                              <clipPath id="clip0_12042_8589">
                                <rect width="20" height="20" fill="white" />
                              </clipPath>
                            </defs>
                          </svg>
                          <p className="h-2 w-full sm:min-w-[200px] rounded-[30px] bg-gray-300 ml-3 mr-3">
                            <span className="h-full w-[60%] rounded-[30px] bg-primary flex"></span>
                          </p>
                          <p className="font-medium text-sm py-[1px] text-gray-800 mr-[2px]">
                            (15)
                          </p>
                        </div>
                        <div className="flex items-center w-full">
                          <p className="font-medium text-lg py-[1px] text-black mr-[2px]">
                            3
                          </p>
                          <svg
                            width="20"
                            height="20"
                            viewBox="0 0 20 20"
                            fill="none"
                            xmlns="http://www.w3.org/2000/svg"
                          >
                            <g clip-path="url(#clip0_12042_8589)">
                              <path
                                d="M9.10326 2.31699C9.47008 1.57374 10.5299 1.57374 10.8967 2.31699L12.7063 5.98347C12.8519 6.27862 13.1335 6.48319 13.4592 6.53051L17.5054 7.11846C18.3256 7.23765 18.6531 8.24562 18.0596 8.82416L15.1318 11.6781C14.8961 11.9079 14.7885 12.2389 14.8442 12.5632L15.5353 16.5931C15.6754 17.41 14.818 18.033 14.0844 17.6473L10.4653 15.7446C10.174 15.5915 9.82598 15.5915 9.53466 15.7446L5.91562 17.6473C5.18199 18.033 4.32456 17.41 4.46467 16.5931L5.15585 12.5632C5.21148 12.2389 5.10393 11.9079 4.86825 11.6781L1.94038 8.82416C1.34687 8.24562 1.67438 7.23765 2.4946 7.11846L6.54081 6.53051C6.86652 6.48319 7.14808 6.27862 7.29374 5.98347L9.10326 2.31699Z"
                                fill="#FBBF24"
                              />
                            </g>
                            <defs>
                              <clipPath id="clip0_12042_8589">
                                <rect width="20" height="20" fill="white" />
                              </clipPath>
                            </defs>
                          </svg>
                          <p className="h-2 w-full sm:min-w-[200px] rounded-[30px] bg-gray-300 ml-3 mr-3">
                            <span className="h-full w-[10%] rounded-[30px] bg-primary flex"></span>
                          </p>
                          <p className="font-medium text-sm py-[1px] text-gray-800 mr-[2px]">
                            (01)
                          </p>
                        </div>
                        <div className="flex items-center w-full">
                          <p className="font-medium text-lg py-[1px] text-black mr-[2px]">
                            2
                          </p>
                          <svg
                            width="20"
                            height="20"
                            viewBox="0 0 20 20"
                            fill="none"
                            xmlns="http://www.w3.org/2000/svg"
                          >
                            <g clip-path="url(#clip0_12042_8589)">
                              <path
                                d="M9.10326 2.31699C9.47008 1.57374 10.5299 1.57374 10.8967 2.31699L12.7063 5.98347C12.8519 6.27862 13.1335 6.48319 13.4592 6.53051L17.5054 7.11846C18.3256 7.23765 18.6531 8.24562 18.0596 8.82416L15.1318 11.6781C14.8961 11.9079 14.7885 12.2389 14.8442 12.5632L15.5353 16.5931C15.6754 17.41 14.818 18.033 14.0844 17.6473L10.4653 15.7446C10.174 15.5915 9.82598 15.5915 9.53466 15.7446L5.91562 17.6473C5.18199 18.033 4.32456 17.41 4.46467 16.5931L5.15585 12.5632C5.21148 12.2389 5.10393 11.9079 4.86825 11.6781L1.94038 8.82416C1.34687 8.24562 1.67438 7.23765 2.4946 7.11846L6.54081 6.53051C6.86652 6.48319 7.14808 6.27862 7.29374 5.98347L9.10326 2.31699Z"
                                fill="#FBBF24"
                              />
                            </g>
                            <defs>
                              <clipPath id="clip0_12042_8589">
                                <rect width="20" height="20" fill="white" />
                              </clipPath>
                            </defs>
                          </svg>
                          <p className="h-2 w-full sm:min-w-[200px] rounded-[30px] bg-gray-300 ml-3 mr-3">
                            <span className="h-full w-[20%] rounded-[30px] bg-primary flex"></span>
                          </p>
                          <p className="font-medium text-sm py-[1px] text-gray-800 mr-[2px]">
                            (03)
                          </p>
                        </div>
                        <div className="flex items-center w-full">
                          <p className="font-medium text-lg py-[1px] text-black mr-[2px]">
                            1
                          </p>
                          <svg
                            width="20"
                            height="20"
                            viewBox="0 0 20 20"
                            fill="none"
                            xmlns="http://www.w3.org/2000/svg"
                          >
                            <g clip-path="url(#clip0_12042_8589)">
                              <path
                                d="M9.10326 2.31699C9.47008 1.57374 10.5299 1.57374 10.8967 2.31699L12.7063 5.98347C12.8519 6.27862 13.1335 6.48319 13.4592 6.53051L17.5054 7.11846C18.3256 7.23765 18.6531 8.24562 18.0596 8.82416L15.1318 11.6781C14.8961 11.9079 14.7885 12.2389 14.8442 12.5632L15.5353 16.5931C15.6754 17.41 14.818 18.033 14.0844 17.6473L10.4653 15.7446C10.174 15.5915 9.82598 15.5915 9.53466 15.7446L5.91562 17.6473C5.18199 18.033 4.32456 17.41 4.46467 16.5931L5.15585 12.5632C5.21148 12.2389 5.10393 11.9079 4.86825 11.6781L1.94038 8.82416C1.34687 8.24562 1.67438 7.23765 2.4946 7.11846L6.54081 6.53051C6.86652 6.48319 7.14808 6.27862 7.29374 5.98347L9.10326 2.31699Z"
                                fill="#FBBF24"
                              />
                            </g>
                            <defs>
                              <clipPath id="clip0_12042_8589">
                                <rect width="20" height="20" fill="white" />
                              </clipPath>
                            </defs>
                          </svg>
                          <p className="h-2 w-full sm:min-w-[200px] rounded-[30px] bg-gray-300 ml-3 mr-3">
                            <span className="h-full w-[0%] rounded-[30px] bg-primary flex"></span>
                          </p>
                          <p className="font-medium text-sm py-[1px] text-gray-800 mr-[2px]">
                            (00)
                          </p>
                        </div>
                      </div>
                    </div>
                    <div className="col-span-12 max-xl:mt-8 xl:col-span-8 xl:pl-8 w-full min-h-[200px]">
                      <div className="grid grid-cols-12 h-full px-6 max-lg:py-3 rounded-3xl bg-gray-100 w-full max-xl:max-w-3xl max-xl:mx-auto">
                        <div className="col-span-12 md:col-span-8 flex items-center scale-[0.9]">
                          <div className="grid grid-cols-2 divide-x-2 divide-gray-200 w-full h-full">
                            <div className="sm:pr-10 flex items-center justify-center flex-col">
                              <h2 className="font-manrope font-bold text-5xl text-black text-center mb-0">
                                4.3
                              </h2>
                              <div className="flex items-center gap-1 mb-4 scale-[0.8]">
                                <svg
                                  xmlns="http://www.w3.org/2000/svg"
                                  width="36"
                                  height="36"
                                  viewBox="0 0 36 36"
                                  fill="none"
                                >
                                  <g clip-path="url(#clip0_13624_3137)">
                                    <path
                                      d="M17.1033 2.71738C17.4701 1.97413 18.5299 1.97413 18.8967 2.71738L23.0574 11.1478C23.2031 11.4429 23.4846 11.6475 23.8103 11.6948L33.1139 13.0467C33.9341 13.1659 34.2616 14.1739 33.6681 14.7524L26.936 21.3146C26.7003 21.5443 26.5927 21.8753 26.6484 22.1997L28.2376 31.4656C28.3777 32.2825 27.5203 32.9055 26.7867 32.5198L18.4653 28.145C18.174 27.9919 17.826 27.9919 17.5347 28.145L9.21334 32.5198C8.47971 32.9055 7.62228 32.2825 7.76239 31.4656L9.35162 22.1997C9.40726 21.8753 9.29971 21.5443 9.06402 21.3146L2.33193 14.7524C1.73841 14.1739 2.06593 13.1659 2.88615 13.0467L12.1897 11.6948C12.5154 11.6475 12.7969 11.4429 12.9426 11.1478L17.1033 2.71738Z"
                                      fill="#FBBF24"
                                    />
                                  </g>
                                  <defs>
                                    <clipPath id="clip0_13624_3137">
                                      <rect
                                        width="36"
                                        height="36"
                                        fill="white"
                                      />
                                    </clipPath>
                                  </defs>
                                </svg>
                                <svg
                                  xmlns="http://www.w3.org/2000/svg"
                                  width="36"
                                  height="36"
                                  viewBox="0 0 36 36"
                                  fill="none"
                                >
                                  <g clip-path="url(#clip0_13624_3137)">
                                    <path
                                      d="M17.1033 2.71738C17.4701 1.97413 18.5299 1.97413 18.8967 2.71738L23.0574 11.1478C23.2031 11.4429 23.4846 11.6475 23.8103 11.6948L33.1139 13.0467C33.9341 13.1659 34.2616 14.1739 33.6681 14.7524L26.936 21.3146C26.7003 21.5443 26.5927 21.8753 26.6484 22.1997L28.2376 31.4656C28.3777 32.2825 27.5203 32.9055 26.7867 32.5198L18.4653 28.145C18.174 27.9919 17.826 27.9919 17.5347 28.145L9.21334 32.5198C8.47971 32.9055 7.62228 32.2825 7.76239 31.4656L9.35162 22.1997C9.40726 21.8753 9.29971 21.5443 9.06402 21.3146L2.33193 14.7524C1.73841 14.1739 2.06593 13.1659 2.88615 13.0467L12.1897 11.6948C12.5154 11.6475 12.7969 11.4429 12.9426 11.1478L17.1033 2.71738Z"
                                      fill="#FBBF24"
                                    />
                                  </g>
                                  <defs>
                                    <clipPath id="clip0_13624_3137">
                                      <rect
                                        width="36"
                                        height="36"
                                        fill="white"
                                      />
                                    </clipPath>
                                  </defs>
                                </svg>
                                <svg
                                  xmlns="http://www.w3.org/2000/svg"
                                  width="36"
                                  height="36"
                                  viewBox="0 0 36 36"
                                  fill="none"
                                >
                                  <g clip-path="url(#clip0_13624_3137)">
                                    <path
                                      d="M17.1033 2.71738C17.4701 1.97413 18.5299 1.97413 18.8967 2.71738L23.0574 11.1478C23.2031 11.4429 23.4846 11.6475 23.8103 11.6948L33.1139 13.0467C33.9341 13.1659 34.2616 14.1739 33.6681 14.7524L26.936 21.3146C26.7003 21.5443 26.5927 21.8753 26.6484 22.1997L28.2376 31.4656C28.3777 32.2825 27.5203 32.9055 26.7867 32.5198L18.4653 28.145C18.174 27.9919 17.826 27.9919 17.5347 28.145L9.21334 32.5198C8.47971 32.9055 7.62228 32.2825 7.76239 31.4656L9.35162 22.1997C9.40726 21.8753 9.29971 21.5443 9.06402 21.3146L2.33193 14.7524C1.73841 14.1739 2.06593 13.1659 2.88615 13.0467L12.1897 11.6948C12.5154 11.6475 12.7969 11.4429 12.9426 11.1478L17.1033 2.71738Z"
                                      fill="#FBBF24"
                                    />
                                  </g>
                                  <defs>
                                    <clipPath id="clip0_13624_3137">
                                      <rect
                                        width="36"
                                        height="36"
                                        fill="white"
                                      />
                                    </clipPath>
                                  </defs>
                                </svg>
                                <svg
                                  xmlns="http://www.w3.org/2000/svg"
                                  width="36"
                                  height="36"
                                  viewBox="0 0 36 36"
                                  fill="none"
                                >
                                  <g clip-path="url(#clip0_13624_3137)">
                                    <path
                                      d="M17.1033 2.71738C17.4701 1.97413 18.5299 1.97413 18.8967 2.71738L23.0574 11.1478C23.2031 11.4429 23.4846 11.6475 23.8103 11.6948L33.1139 13.0467C33.9341 13.1659 34.2616 14.1739 33.6681 14.7524L26.936 21.3146C26.7003 21.5443 26.5927 21.8753 26.6484 22.1997L28.2376 31.4656C28.3777 32.2825 27.5203 32.9055 26.7867 32.5198L18.4653 28.145C18.174 27.9919 17.826 27.9919 17.5347 28.145L9.21334 32.5198C8.47971 32.9055 7.62228 32.2825 7.76239 31.4656L9.35162 22.1997C9.40726 21.8753 9.29971 21.5443 9.06402 21.3146L2.33193 14.7524C1.73841 14.1739 2.06593 13.1659 2.88615 13.0467L12.1897 11.6948C12.5154 11.6475 12.7969 11.4429 12.9426 11.1478L17.1033 2.71738Z"
                                      fill="#FBBF24"
                                    />
                                  </g>
                                  <defs>
                                    <clipPath id="clip0_13624_3137">
                                      <rect
                                        width="36"
                                        height="36"
                                        fill="white"
                                      />
                                    </clipPath>
                                  </defs>
                                </svg>
                                <svg
                                  xmlns="http://www.w3.org/2000/svg"
                                  width="36"
                                  height="36"
                                  viewBox="0 0 36 36"
                                  fill="none"
                                >
                                  <g clip-path="url(#clip0_13624_3137)">
                                    <path
                                      d="M17.1033 2.71738C17.4701 1.97413 18.5299 1.97413 18.8967 2.71738L23.0574 11.1478C23.2031 11.4429 23.4846 11.6475 23.8103 11.6948L33.1139 13.0467C33.9341 13.1659 34.2616 14.1739 33.6681 14.7524L26.936 21.3146C26.7003 21.5443 26.5927 21.8753 26.6484 22.1997L28.2376 31.4656C28.3777 32.2825 27.5203 32.9055 26.7867 32.5198L18.4653 28.145C18.174 27.9919 17.826 27.9919 17.5347 28.145L9.21334 32.5198C8.47971 32.9055 7.62228 32.2825 7.76239 31.4656L9.35162 22.1997C9.40726 21.8753 9.29971 21.5443 9.06402 21.3146L2.33193 14.7524C1.73841 14.1739 2.06593 13.1659 2.88615 13.0467L12.1897 11.6948C12.5154 11.6475 12.7969 11.4429 12.9426 11.1478L17.1033 2.71738Z"
                                      fill="#FBBF24"
                                    />
                                  </g>
                                  <defs>
                                    <clipPath id="clip0_13624_3137">
                                      <rect
                                        width="36"
                                        height="36"
                                        fill="white"
                                      />
                                    </clipPath>
                                  </defs>
                                </svg>
                              </div>
                              <p className="font-normal text-lg leading-8 text-gray-400">
                                46 Ratings
                              </p>
                            </div>
                            <div className="sm:pl-10 flex items-center justify-center flex-col">
                              <h2 className="font-manrope font-bold text-5xl text-black text-center mb-0">
                                4.8
                              </h2>
                              <div className="flex items-center gap-1 mb-4 scale-[0.8]">
                                <svg
                                  xmlns="http://www.w3.org/2000/svg"
                                  width="36"
                                  height="36"
                                  viewBox="0 0 36 36"
                                  fill="none"
                                >
                                  <g clip-path="url(#clip0_13624_3137)">
                                    <path
                                      d="M17.1033 2.71738C17.4701 1.97413 18.5299 1.97413 18.8967 2.71738L23.0574 11.1478C23.2031 11.4429 23.4846 11.6475 23.8103 11.6948L33.1139 13.0467C33.9341 13.1659 34.2616 14.1739 33.6681 14.7524L26.936 21.3146C26.7003 21.5443 26.5927 21.8753 26.6484 22.1997L28.2376 31.4656C28.3777 32.2825 27.5203 32.9055 26.7867 32.5198L18.4653 28.145C18.174 27.9919 17.826 27.9919 17.5347 28.145L9.21334 32.5198C8.47971 32.9055 7.62228 32.2825 7.76239 31.4656L9.35162 22.1997C9.40726 21.8753 9.29971 21.5443 9.06402 21.3146L2.33193 14.7524C1.73841 14.1739 2.06593 13.1659 2.88615 13.0467L12.1897 11.6948C12.5154 11.6475 12.7969 11.4429 12.9426 11.1478L17.1033 2.71738Z"
                                      fill="#FBBF24"
                                    />
                                  </g>
                                  <defs>
                                    <clipPath id="clip0_13624_3137">
                                      <rect
                                        width="36"
                                        height="36"
                                        fill="white"
                                      />
                                    </clipPath>
                                  </defs>
                                </svg>
                                <svg
                                  xmlns="http://www.w3.org/2000/svg"
                                  width="36"
                                  height="36"
                                  viewBox="0 0 36 36"
                                  fill="none"
                                >
                                  <g clip-path="url(#clip0_13624_3137)">
                                    <path
                                      d="M17.1033 2.71738C17.4701 1.97413 18.5299 1.97413 18.8967 2.71738L23.0574 11.1478C23.2031 11.4429 23.4846 11.6475 23.8103 11.6948L33.1139 13.0467C33.9341 13.1659 34.2616 14.1739 33.6681 14.7524L26.936 21.3146C26.7003 21.5443 26.5927 21.8753 26.6484 22.1997L28.2376 31.4656C28.3777 32.2825 27.5203 32.9055 26.7867 32.5198L18.4653 28.145C18.174 27.9919 17.826 27.9919 17.5347 28.145L9.21334 32.5198C8.47971 32.9055 7.62228 32.2825 7.76239 31.4656L9.35162 22.1997C9.40726 21.8753 9.29971 21.5443 9.06402 21.3146L2.33193 14.7524C1.73841 14.1739 2.06593 13.1659 2.88615 13.0467L12.1897 11.6948C12.5154 11.6475 12.7969 11.4429 12.9426 11.1478L17.1033 2.71738Z"
                                      fill="#FBBF24"
                                    />
                                  </g>
                                  <defs>
                                    <clipPath id="clip0_13624_3137">
                                      <rect
                                        width="36"
                                        height="36"
                                        fill="white"
                                      />
                                    </clipPath>
                                  </defs>
                                </svg>
                                <svg
                                  xmlns="http://www.w3.org/2000/svg"
                                  width="36"
                                  height="36"
                                  viewBox="0 0 36 36"
                                  fill="none"
                                >
                                  <g clip-path="url(#clip0_13624_3137)">
                                    <path
                                      d="M17.1033 2.71738C17.4701 1.97413 18.5299 1.97413 18.8967 2.71738L23.0574 11.1478C23.2031 11.4429 23.4846 11.6475 23.8103 11.6948L33.1139 13.0467C33.9341 13.1659 34.2616 14.1739 33.6681 14.7524L26.936 21.3146C26.7003 21.5443 26.5927 21.8753 26.6484 22.1997L28.2376 31.4656C28.3777 32.2825 27.5203 32.9055 26.7867 32.5198L18.4653 28.145C18.174 27.9919 17.826 27.9919 17.5347 28.145L9.21334 32.5198C8.47971 32.9055 7.62228 32.2825 7.76239 31.4656L9.35162 22.1997C9.40726 21.8753 9.29971 21.5443 9.06402 21.3146L2.33193 14.7524C1.73841 14.1739 2.06593 13.1659 2.88615 13.0467L12.1897 11.6948C12.5154 11.6475 12.7969 11.4429 12.9426 11.1478L17.1033 2.71738Z"
                                      fill="#FBBF24"
                                    />
                                  </g>
                                  <defs>
                                    <clipPath id="clip0_13624_3137">
                                      <rect
                                        width="36"
                                        height="36"
                                        fill="white"
                                      />
                                    </clipPath>
                                  </defs>
                                </svg>
                                <svg
                                  xmlns="http://www.w3.org/2000/svg"
                                  width="36"
                                  height="36"
                                  viewBox="0 0 36 36"
                                  fill="none"
                                >
                                  <g clip-path="url(#clip0_13624_3137)">
                                    <path
                                      d="M17.1033 2.71738C17.4701 1.97413 18.5299 1.97413 18.8967 2.71738L23.0574 11.1478C23.2031 11.4429 23.4846 11.6475 23.8103 11.6948L33.1139 13.0467C33.9341 13.1659 34.2616 14.1739 33.6681 14.7524L26.936 21.3146C26.7003 21.5443 26.5927 21.8753 26.6484 22.1997L28.2376 31.4656C28.3777 32.2825 27.5203 32.9055 26.7867 32.5198L18.4653 28.145C18.174 27.9919 17.826 27.9919 17.5347 28.145L9.21334 32.5198C8.47971 32.9055 7.62228 32.2825 7.76239 31.4656L9.35162 22.1997C9.40726 21.8753 9.29971 21.5443 9.06402 21.3146L2.33193 14.7524C1.73841 14.1739 2.06593 13.1659 2.88615 13.0467L12.1897 11.6948C12.5154 11.6475 12.7969 11.4429 12.9426 11.1478L17.1033 2.71738Z"
                                      fill="#FBBF24"
                                    />
                                  </g>
                                  <defs>
                                    <clipPath id="clip0_13624_3137">
                                      <rect
                                        width="36"
                                        height="36"
                                        fill="white"
                                      />
                                    </clipPath>
                                  </defs>
                                </svg>
                                <svg
                                  xmlns="http://www.w3.org/2000/svg"
                                  width="36"
                                  height="36"
                                  viewBox="0 0 36 36"
                                  fill="none"
                                >
                                  <g clip-path="url(#clip0_13624_3137)">
                                    <path
                                      d="M17.1033 2.71738C17.4701 1.97413 18.5299 1.97413 18.8967 2.71738L23.0574 11.1478C23.2031 11.4429 23.4846 11.6475 23.8103 11.6948L33.1139 13.0467C33.9341 13.1659 34.2616 14.1739 33.6681 14.7524L26.936 21.3146C26.7003 21.5443 26.5927 21.8753 26.6484 22.1997L28.2376 31.4656C28.3777 32.2825 27.5203 32.9055 26.7867 32.5198L18.4653 28.145C18.174 27.9919 17.826 27.9919 17.5347 28.145L9.21334 32.5198C8.47971 32.9055 7.62228 32.2825 7.76239 31.4656L9.35162 22.1997C9.40726 21.8753 9.29971 21.5443 9.06402 21.3146L2.33193 14.7524C1.73841 14.1739 2.06593 13.1659 2.88615 13.0467L12.1897 11.6948C12.5154 11.6475 12.7969 11.4429 12.9426 11.1478L17.1033 2.71738Z"
                                      fill="#FBBF24"
                                    />
                                  </g>
                                  <defs>
                                    <clipPath id="clip0_13624_3137">
                                      <rect
                                        width="36"
                                        height="36"
                                        fill="white"
                                      />
                                    </clipPath>
                                  </defs>
                                </svg>
                              </div>
                              <p className="font-normal text-lg leading-8 text-gray-400">
                                Last Month
                              </p>
                            </div>
                          </div>
                        </div>
                        <div className="col-span-12 md:col-span-4 md:pl-8">
                          <div className="flex items-center gap-3 flex-col justify-center w-full h-full ">
                            <Button isAction size="md" className="">
                              Write A Review
                            </Button>
                            <Button className="">See All Reviews</Button>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>

                  {/* Review */}
                  <div className="border-b border-gray-200 max-xl:max-w-3xl max-xl:mx-auto">
                    <h4 className="font-manrope font-semibold text-xl leading-10 text-primary mb-6">
                      Most helpful positive reviews
                    </h4>
                    <div className="grid gap-6 px-10">
                      <div className="relative pb-8 border border-gray-300 max-xl:max-w-2xl max-xl:mx-auto bg-gray-100 p-6 px-10 rounded-lg">
                        <div className="flex items-center gap-3 mb-8 -ml-16">
                          <div className="scale-[0.9] flex items-center border-2 border-gray-100 bg-gray-200 shadow-lg rounded-xl p-2 px-3">
                            <svg
                              xmlns="http://www.w3.org/2000/svg"
                              width="30"
                              height="30"
                              viewBox="0 0 30 30"
                              fill="none"
                            >
                              <g clip-path="url(#clip0_13624_2892)">
                                <path
                                  d="M14.1033 2.56698C14.4701 1.82374 15.5299 1.82374 15.8967 2.56699L19.1757 9.21093C19.3214 9.50607 19.6029 9.71064 19.9287 9.75797L27.2607 10.8234C28.0809 10.9426 28.4084 11.9505 27.8149 12.5291L22.5094 17.7007C22.2737 17.9304 22.1662 18.2614 22.2218 18.5858L23.4743 25.8882C23.6144 26.7051 22.7569 27.3281 22.0233 26.9424L15.4653 23.4946C15.174 23.3415 14.826 23.3415 14.5347 23.4946L7.9767 26.9424C7.24307 27.3281 6.38563 26.7051 6.52574 25.8882L7.7782 18.5858C7.83384 18.2614 7.72629 17.9304 7.49061 17.7007L2.1851 12.5291C1.59159 11.9505 1.91909 10.9426 2.73931 10.8234L10.0713 9.75797C10.3971 9.71064 10.6786 9.50607 10.8243 9.21093L14.1033 2.56698Z"
                                  fill="#FBBF24"
                                />
                              </g>
                              <defs>
                                <clipPath id="clip0_13624_2892">
                                  <rect width="30" height="30" fill="white" />
                                </clipPath>
                              </defs>
                            </svg>
                            <svg
                              xmlns="http://www.w3.org/2000/svg"
                              width="30"
                              height="30"
                              viewBox="0 0 30 30"
                              fill="none"
                            >
                              <g clip-path="url(#clip0_13624_2892)">
                                <path
                                  d="M14.1033 2.56698C14.4701 1.82374 15.5299 1.82374 15.8967 2.56699L19.1757 9.21093C19.3214 9.50607 19.6029 9.71064 19.9287 9.75797L27.2607 10.8234C28.0809 10.9426 28.4084 11.9505 27.8149 12.5291L22.5094 17.7007C22.2737 17.9304 22.1662 18.2614 22.2218 18.5858L23.4743 25.8882C23.6144 26.7051 22.7569 27.3281 22.0233 26.9424L15.4653 23.4946C15.174 23.3415 14.826 23.3415 14.5347 23.4946L7.9767 26.9424C7.24307 27.3281 6.38563 26.7051 6.52574 25.8882L7.7782 18.5858C7.83384 18.2614 7.72629 17.9304 7.49061 17.7007L2.1851 12.5291C1.59159 11.9505 1.91909 10.9426 2.73931 10.8234L10.0713 9.75797C10.3971 9.71064 10.6786 9.50607 10.8243 9.21093L14.1033 2.56698Z"
                                  fill="#FBBF24"
                                />
                              </g>
                              <defs>
                                <clipPath id="clip0_13624_2892">
                                  <rect width="30" height="30" fill="white" />
                                </clipPath>
                              </defs>
                            </svg>
                            <svg
                              xmlns="http://www.w3.org/2000/svg"
                              width="30"
                              height="30"
                              viewBox="0 0 30 30"
                              fill="none"
                            >
                              <g clip-path="url(#clip0_13624_2892)">
                                <path
                                  d="M14.1033 2.56698C14.4701 1.82374 15.5299 1.82374 15.8967 2.56699L19.1757 9.21093C19.3214 9.50607 19.6029 9.71064 19.9287 9.75797L27.2607 10.8234C28.0809 10.9426 28.4084 11.9505 27.8149 12.5291L22.5094 17.7007C22.2737 17.9304 22.1662 18.2614 22.2218 18.5858L23.4743 25.8882C23.6144 26.7051 22.7569 27.3281 22.0233 26.9424L15.4653 23.4946C15.174 23.3415 14.826 23.3415 14.5347 23.4946L7.9767 26.9424C7.24307 27.3281 6.38563 26.7051 6.52574 25.8882L7.7782 18.5858C7.83384 18.2614 7.72629 17.9304 7.49061 17.7007L2.1851 12.5291C1.59159 11.9505 1.91909 10.9426 2.73931 10.8234L10.0713 9.75797C10.3971 9.71064 10.6786 9.50607 10.8243 9.21093L14.1033 2.56698Z"
                                  fill="#FBBF24"
                                />
                              </g>
                              <defs>
                                <clipPath id="clip0_13624_2892">
                                  <rect width="30" height="30" fill="white" />
                                </clipPath>
                              </defs>
                            </svg>
                            <svg
                              xmlns="http://www.w3.org/2000/svg"
                              width="30"
                              height="30"
                              viewBox="0 0 30 30"
                              fill="none"
                            >
                              <g clip-path="url(#clip0_13624_2892)">
                                <path
                                  d="M14.1033 2.56698C14.4701 1.82374 15.5299 1.82374 15.8967 2.56699L19.1757 9.21093C19.3214 9.50607 19.6029 9.71064 19.9287 9.75797L27.2607 10.8234C28.0809 10.9426 28.4084 11.9505 27.8149 12.5291L22.5094 17.7007C22.2737 17.9304 22.1662 18.2614 22.2218 18.5858L23.4743 25.8882C23.6144 26.7051 22.7569 27.3281 22.0233 26.9424L15.4653 23.4946C15.174 23.3415 14.826 23.3415 14.5347 23.4946L7.9767 26.9424C7.24307 27.3281 6.38563 26.7051 6.52574 25.8882L7.7782 18.5858C7.83384 18.2614 7.72629 17.9304 7.49061 17.7007L2.1851 12.5291C1.59159 11.9505 1.91909 10.9426 2.73931 10.8234L10.0713 9.75797C10.3971 9.71064 10.6786 9.50607 10.8243 9.21093L14.1033 2.56698Z"
                                  fill="#FBBF24"
                                />
                              </g>
                              <defs>
                                <clipPath id="clip0_13624_2892">
                                  <rect width="30" height="30" fill="white" />
                                </clipPath>
                              </defs>
                            </svg>
                            <svg
                              xmlns="http://www.w3.org/2000/svg"
                              width="30"
                              height="30"
                              viewBox="0 0 30 30"
                              fill="none"
                            >
                              <g clip-path="url(#clip0_13624_2892)">
                                <path
                                  d="M14.1033 2.56698C14.4701 1.82374 15.5299 1.82374 15.8967 2.56699L19.1757 9.21093C19.3214 9.50607 19.6029 9.71064 19.9287 9.75797L27.2607 10.8234C28.0809 10.9426 28.4084 11.9505 27.8149 12.5291L22.5094 17.7007C22.2737 17.9304 22.1662 18.2614 22.2218 18.5858L23.4743 25.8882C23.6144 26.7051 22.7569 27.3281 22.0233 26.9424L15.4653 23.4946C15.174 23.3415 14.826 23.3415 14.5347 23.4946L7.9767 26.9424C7.24307 27.3281 6.38563 26.7051 6.52574 25.8882L7.7782 18.5858C7.83384 18.2614 7.72629 17.9304 7.49061 17.7007L2.1851 12.5291C1.59159 11.9505 1.91909 10.9426 2.73931 10.8234L10.0713 9.75797C10.3971 9.71064 10.6786 9.50607 10.8243 9.21093L14.1033 2.56698Z"
                                  fill="#FBBF24"
                                />
                              </g>
                              <defs>
                                <clipPath id="clip0_13624_2892">
                                  <rect width="30" height="30" fill="white" />
                                </clipPath>
                              </defs>
                            </svg>
                          </div>
                          <h3 className="font-manrope font-semibold text-xl sm:text-2xl leading-9 text-black">
                            Outstanding Experience!!!
                          </h3>
                        </div>
                        <div className="flex sm:items-center flex-col min-[400px]:flex-row justify-between gap-5 mb-4 pl-6">
                          <div className="flex items-center gap-3">
                            <img
                              src="https://pagedone.io/asset/uploads/1704349572.png"
                              alt="John image"
                              className="w-8 h-8 border-2 border-primary rounded-full"
                            />
                            <h6 className="font-semibold text-lg leading-8 text-primary">
                              John Watson
                            </h6>
                          </div>
                          <p className="font-normal text-sm leading-8 text-gray-400">
                            Nov 01, 2023
                          </p>
                        </div>
                        <p className="font-normal text-lg leading-8 text-gray-400 max-xl:text-justify">
                          One of the standout features of Pagedone is its
                          intuitive and user-friendly interface. Navigating
                          through the system feels natural, and the layout makes
                          it easy to locate and utilize various design elements.
                          This is particularly beneficial for designers looking
                          to streamline their workflow.
                        </p>
                      </div>
                      <div className="relative pb-8 border border-gray-300 max-xl:max-w-2xl max-xl:mx-auto bg-gray-100 p-6 px-10 rounded-lg">
                        <div className="flex items-center gap-3 mb-8 -ml-16">
                          <div className="scale-[0.9] flex items-center border-2 border-gray-100 bg-gray-200 shadow-lg rounded-xl p-2 px-3">
                            <svg
                              xmlns="http://www.w3.org/2000/svg"
                              width="30"
                              height="30"
                              viewBox="0 0 30 30"
                              fill="none"
                            >
                              <g clip-path="url(#clip0_13624_2892)">
                                <path
                                  d="M14.1033 2.56698C14.4701 1.82374 15.5299 1.82374 15.8967 2.56699L19.1757 9.21093C19.3214 9.50607 19.6029 9.71064 19.9287 9.75797L27.2607 10.8234C28.0809 10.9426 28.4084 11.9505 27.8149 12.5291L22.5094 17.7007C22.2737 17.9304 22.1662 18.2614 22.2218 18.5858L23.4743 25.8882C23.6144 26.7051 22.7569 27.3281 22.0233 26.9424L15.4653 23.4946C15.174 23.3415 14.826 23.3415 14.5347 23.4946L7.9767 26.9424C7.24307 27.3281 6.38563 26.7051 6.52574 25.8882L7.7782 18.5858C7.83384 18.2614 7.72629 17.9304 7.49061 17.7007L2.1851 12.5291C1.59159 11.9505 1.91909 10.9426 2.73931 10.8234L10.0713 9.75797C10.3971 9.71064 10.6786 9.50607 10.8243 9.21093L14.1033 2.56698Z"
                                  fill="#FBBF24"
                                />
                              </g>
                              <defs>
                                <clipPath id="clip0_13624_2892">
                                  <rect width="30" height="30" fill="white" />
                                </clipPath>
                              </defs>
                            </svg>
                            <svg
                              xmlns="http://www.w3.org/2000/svg"
                              width="30"
                              height="30"
                              viewBox="0 0 30 30"
                              fill="none"
                            >
                              <g clip-path="url(#clip0_13624_2892)">
                                <path
                                  d="M14.1033 2.56698C14.4701 1.82374 15.5299 1.82374 15.8967 2.56699L19.1757 9.21093C19.3214 9.50607 19.6029 9.71064 19.9287 9.75797L27.2607 10.8234C28.0809 10.9426 28.4084 11.9505 27.8149 12.5291L22.5094 17.7007C22.2737 17.9304 22.1662 18.2614 22.2218 18.5858L23.4743 25.8882C23.6144 26.7051 22.7569 27.3281 22.0233 26.9424L15.4653 23.4946C15.174 23.3415 14.826 23.3415 14.5347 23.4946L7.9767 26.9424C7.24307 27.3281 6.38563 26.7051 6.52574 25.8882L7.7782 18.5858C7.83384 18.2614 7.72629 17.9304 7.49061 17.7007L2.1851 12.5291C1.59159 11.9505 1.91909 10.9426 2.73931 10.8234L10.0713 9.75797C10.3971 9.71064 10.6786 9.50607 10.8243 9.21093L14.1033 2.56698Z"
                                  fill="#FBBF24"
                                />
                              </g>
                              <defs>
                                <clipPath id="clip0_13624_2892">
                                  <rect width="30" height="30" fill="white" />
                                </clipPath>
                              </defs>
                            </svg>
                            <svg
                              xmlns="http://www.w3.org/2000/svg"
                              width="30"
                              height="30"
                              viewBox="0 0 30 30"
                              fill="none"
                            >
                              <g clip-path="url(#clip0_13624_2892)">
                                <path
                                  d="M14.1033 2.56698C14.4701 1.82374 15.5299 1.82374 15.8967 2.56699L19.1757 9.21093C19.3214 9.50607 19.6029 9.71064 19.9287 9.75797L27.2607 10.8234C28.0809 10.9426 28.4084 11.9505 27.8149 12.5291L22.5094 17.7007C22.2737 17.9304 22.1662 18.2614 22.2218 18.5858L23.4743 25.8882C23.6144 26.7051 22.7569 27.3281 22.0233 26.9424L15.4653 23.4946C15.174 23.3415 14.826 23.3415 14.5347 23.4946L7.9767 26.9424C7.24307 27.3281 6.38563 26.7051 6.52574 25.8882L7.7782 18.5858C7.83384 18.2614 7.72629 17.9304 7.49061 17.7007L2.1851 12.5291C1.59159 11.9505 1.91909 10.9426 2.73931 10.8234L10.0713 9.75797C10.3971 9.71064 10.6786 9.50607 10.8243 9.21093L14.1033 2.56698Z"
                                  fill="#FBBF24"
                                />
                              </g>
                              <defs>
                                <clipPath id="clip0_13624_2892">
                                  <rect width="30" height="30" fill="white" />
                                </clipPath>
                              </defs>
                            </svg>
                            <svg
                              xmlns="http://www.w3.org/2000/svg"
                              width="30"
                              height="30"
                              viewBox="0 0 30 30"
                              fill="none"
                            >
                              <g clip-path="url(#clip0_13624_2892)">
                                <path
                                  d="M14.1033 2.56698C14.4701 1.82374 15.5299 1.82374 15.8967 2.56699L19.1757 9.21093C19.3214 9.50607 19.6029 9.71064 19.9287 9.75797L27.2607 10.8234C28.0809 10.9426 28.4084 11.9505 27.8149 12.5291L22.5094 17.7007C22.2737 17.9304 22.1662 18.2614 22.2218 18.5858L23.4743 25.8882C23.6144 26.7051 22.7569 27.3281 22.0233 26.9424L15.4653 23.4946C15.174 23.3415 14.826 23.3415 14.5347 23.4946L7.9767 26.9424C7.24307 27.3281 6.38563 26.7051 6.52574 25.8882L7.7782 18.5858C7.83384 18.2614 7.72629 17.9304 7.49061 17.7007L2.1851 12.5291C1.59159 11.9505 1.91909 10.9426 2.73931 10.8234L10.0713 9.75797C10.3971 9.71064 10.6786 9.50607 10.8243 9.21093L14.1033 2.56698Z"
                                  fill="#FBBF24"
                                />
                              </g>
                              <defs>
                                <clipPath id="clip0_13624_2892">
                                  <rect width="30" height="30" fill="white" />
                                </clipPath>
                              </defs>
                            </svg>
                            <svg
                              xmlns="http://www.w3.org/2000/svg"
                              width="30"
                              height="30"
                              viewBox="0 0 30 30"
                              fill="none"
                            >
                              <g clip-path="url(#clip0_13624_2892)">
                                <path
                                  d="M14.1033 2.56698C14.4701 1.82374 15.5299 1.82374 15.8967 2.56699L19.1757 9.21093C19.3214 9.50607 19.6029 9.71064 19.9287 9.75797L27.2607 10.8234C28.0809 10.9426 28.4084 11.9505 27.8149 12.5291L22.5094 17.7007C22.2737 17.9304 22.1662 18.2614 22.2218 18.5858L23.4743 25.8882C23.6144 26.7051 22.7569 27.3281 22.0233 26.9424L15.4653 23.4946C15.174 23.3415 14.826 23.3415 14.5347 23.4946L7.9767 26.9424C7.24307 27.3281 6.38563 26.7051 6.52574 25.8882L7.7782 18.5858C7.83384 18.2614 7.72629 17.9304 7.49061 17.7007L2.1851 12.5291C1.59159 11.9505 1.91909 10.9426 2.73931 10.8234L10.0713 9.75797C10.3971 9.71064 10.6786 9.50607 10.8243 9.21093L14.1033 2.56698Z"
                                  fill="#FBBF24"
                                />
                              </g>
                              <defs>
                                <clipPath id="clip0_13624_2892">
                                  <rect width="30" height="30" fill="white" />
                                </clipPath>
                              </defs>
                            </svg>
                          </div>
                          <h3 className="font-manrope font-semibold text-xl sm:text-2xl leading-9 text-black">
                            Outstanding Experience!!!
                          </h3>
                        </div>
                        <div className="flex sm:items-center flex-col min-[400px]:flex-row justify-between gap-5 mb-4 pl-6">
                          <div className="flex items-center gap-3">
                            <img
                              src="https://pagedone.io/asset/uploads/1704349572.png"
                              alt="John image"
                              className="w-8 h-8 border-2 border-primary rounded-full"
                            />
                            <h6 className="font-semibold text-lg leading-8 text-primary">
                              John Watson
                            </h6>
                          </div>
                          <p className="font-normal text-sm leading-8 text-gray-400">
                            Nov 01, 2023
                          </p>
                        </div>
                        <p className="font-normal text-lg leading-8 text-gray-400 max-xl:text-justify">
                          One of the standout features of Pagedone is its
                          intuitive and user-friendly interface. Navigating
                          through the system feels natural, and the layout makes
                          it easy to locate and utilize various design elements.
                          This is particularly beneficial for designers looking
                          to streamline their workflow.
                        </p>
                      </div>
                    </div>
                  </div>
                  <div className="flex flex-col sm:flex-row items-center justify-between pt-8  max-xl:max-w-3xl max-xl:mx-auto">
                    <p className="font-normal text-lg py-[1px] text-black">
                      46 reviews
                    </p>
                    <form>
                      <div className="flex">
                        <div className="relative flex items-center">
                          <div className="absolute left-3 px-2 py-2">
                            <p className="font-normal leading-8 text-gray-500">
                              Sort by:
                            </p>
                          </div>
                          <input
                            type="text"
                            className="block w-60 h-11 pr-4 pl-20 py-2.5 leading-8 font-medium rounded-full cursor-pointer shadow-xs text-black bg-transparent placeholder-black focus:outline-gray-200 "
                            placeholder="Most Relevant"
                          />
                          <div
                            id="dropdown-button"
                            data-target="dropdown"
                            className="dropdown-toggle flex-shrink-0 cursor-pointer z-10 inline-flex items-center py-2.5 px-4 text-base font-medium text-center text-gray-900 bg-transparent absolute right-0 top-2 pl-2 "
                          >
                            <svg
                              className="ml-2"
                              width="12"
                              height="7"
                              viewBox="0 0 12 7"
                              fill="none"
                              xmlns="http://www.w3.org/2000/svg"
                            >
                              <path
                                d="M1 1.5L4.58578 5.08578C5.25245 5.75245 5.58579 6.08579 6 6.08579C6.41421 6.08579 6.74755 5.75245 7.41421 5.08579L11 1.5"
                                stroke="#6B7280"
                                stroke-width="1.5"
                                stroke-linecap="round"
                                stroke-linejoin="round"
                              />
                            </svg>
                          </div>
                          <div
                            id="dropdown"
                            className="absolute top-9 right-0 z-10 hidden bg-white divide-y divide-gray-100 rounded-lg shadow w-44 dark:bg-gray-700"
                          >
                            <ul
                              className="py-2 text-sm text-gray-700 dark:text-gray-200"
                              aria-labelledby="dropdown-button"
                            >
                              <li>
                                <a
                                  href="#"
                                  className="block px-4 py-2 hover:bg-gray-100 dark:hover:bg-gray-600 dark:hover:text-white"
                                >
                                  Most Relevant
                                </a>
                              </li>
                              <li>
                                <a
                                  href="#"
                                  className="block px-4 py-2 hover:bg-gray-100 dark:hover:bg-gray-600 dark:hover:text-white"
                                >
                                  last week
                                </a>
                              </li>
                              <li>
                                <a
                                  href="#"
                                  className="block px-4 py-2 hover:bg-gray-100 dark:hover:bg-gray-600 dark:hover:text-white"
                                >
                                  oldest
                                </a>
                              </li>
                            </ul>
                          </div>
                        </div>
                      </div>
                    </form>
                  </div>
                </div>
              </div>
            </section>
          </div>
        </div>
      </div>
    </div>
  );
}
