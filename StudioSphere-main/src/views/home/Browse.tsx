import PageTitle from "components/atoms/PageTitle";
import ProductCard from "components/atoms/ProductCard";
import {
  APIProvider,
  AdvancedMarker,
  Map,
  Pin,
} from "@vis.gl/react-google-maps";
import { useContext, useEffect, useState } from "react";
import ProductListItem from "components/atoms/ProductListItem";
import { Tooltip } from "flowbite-react";
import AppContext from "context/AppContext";
import FilteringSidebar from "components/molecules/FilteringSidebar";

export default function Browse() {
  const [listType, setListType] = useState<"LIST" | "GRID" | "MAP">("GRID");

  const { filteredStudios } = useContext(AppContext);
  const [list, setList] = useState<any[]>(filteredStudios);

  const [sort, setSort] = useState<any>(null);

  const [pagination, setPagination] = useState<any>({
    page: 0,
    skip: 0,
    take: 9,
  });

  useEffect(() => {
    console.log(pagination);
    setList(
      filteredStudios.slice(pagination.skip, pagination.skip + pagination.take)
    );
  }, [pagination, filteredStudios]);

  useEffect(() => {
    console.log(sort);
    if (sort === "price") {
      const temp = [...filteredStudios]
      setList([
        ...temp.sort((a: any, b: any) => {
          return +(
            Math.max(
              a?.rooms.map((x: any, i: number) => {
                return x.room_price;
              })
            ) -
            Math.max(
              b?.rooms.map((x: any, i: number) => {
                return x.room_price;
              })
            )
          );
        }),
      ]);
    }
    if (sort === null) {
      setList([...filteredStudios]);
    }
  }, [sort]);

  return (
    <div className="flex flex-col h-full w-full">
      <PageTitle title={"Browse Recording Studios"} />
      <div className="z-40 grid grid-cols-4 gap-10 w-full p-6 md:p-10 md:px-20 -mt-[85px]">
        {/* Filtering */}
        <FilteringSidebar />

        {/* main */}
        <div className="relative col-span-3 flex flex-col gap-3 rounded-xl bg-gray-200 p-6">
          <div className="absolute top-4 left-10 flex items-center gap-3">
            <span className="text-sm font-semibold">SORT BY :</span>
            <button
              onClick={() =>
                sort === "price" ? setSort(null) : setSort("price")
              }
              className={`rounded-full shadow-lg px-3 py-0.5 text-sm font-semibold ${
                sort === "price" ? "bg-primary text-neutral2" : "bg-secondary3"
              }`}
            >
              {sort === "price" ? (
                <i className="fa-solid fa-check pr-2"></i>
              ) : (
                <i className="fa-solid fa-caret-down pr-2"></i>
              )}
              Price
            </button>
            <button
              onClick={() =>
                sort === "distance" ? setSort(null) : setSort("distance")
              }
              className={`rounded-full shadow-lg px-3 py-0.5 text-sm font-semibold ${
                sort === "distance"
                  ? "bg-primary text-neutral2"
                  : "bg-secondary3"
              }`}
            >
              {sort === "distance" ? (
                <i className="fa-solid fa-check pr-2"></i>
              ) : (
                <i className="fa-solid fa-caret-down pr-2"></i>
              )}
              Distance
            </button>
          </div>

          <div className="flex items-center gap-6 rounded-b-xl shadow-lg bg-gray-100 ml-auto mr-10 px-6 py-2 -mt-7 border-t-4 border-primary">
            <Tooltip content="Grid View" placement="top">
              <button
                onClick={() => setListType("GRID")}
                className={`px-3 rounded-lg ${
                  listType === "GRID"
                    ? "text-neutral2 bg-primary hover:text-neutral2"
                    : "hover:text-primary"
                }`}
              >
                <i className="fa-solid fa-grip"></i>
              </button>
            </Tooltip>
            <Tooltip content="List View" placement="top">
              <button
                onClick={() => setListType("LIST")}
                className={`px-3 rounded-lg  ${
                  listType === "LIST"
                    ? "text-neutral2 bg-primary hover:text-neutral2"
                    : "hover:text-primary"
                }`}
              >
                <i className="fa-solid fa-list"></i>
              </button>
            </Tooltip>
            <Tooltip content="Map View" placement="top">
              <button
                onClick={() => setListType("MAP")}
                className={`px-3 rounded-lg ${
                  listType === "MAP"
                    ? "text-neutral2 bg-primary hover:text-neutral2"
                    : "hover:text-primary"
                }`}
              >
                <i className="fa-solid fa-map-location-dot"></i>
              </button>
            </Tooltip>
          </div>

          {listType === "GRID" && (
            <>
              <div className="grid md:grid-cols-3 gap-6 w-full">
                {list.map((item: any, index: number) => {
                  return <ProductCard key={index} studio={item} />;
                })}
              </div>
              {/* Pagination */}
              {filteredStudios.length > pagination.take && (
                <div className="flex items-center gap-4 mx-auto mt-3">
                  <button
                    disabled={pagination.page === 0}
                    onClick={() =>
                      setPagination({
                        ...pagination,
                        page: pagination.page - 1,
                        skip: pagination.skip - pagination.take,
                      })
                    }
                    className="flex items-center gap-2 px-6 py-3 font-sans text-xs font-bold text-center text-gray-900 uppercase align-middle transition-all rounded-lg select-none hover:bg-gray-900/10 active:bg-gray-900/20 disabled:pointer-events-none disabled:opacity-50 disabled:shadow-none"
                    type="button"
                  >
                    <svg
                      xmlns="http://www.w3.org/2000/svg"
                      fill="none"
                      viewBox="0 0 24 24"
                      strokeWidth="2"
                      stroke="currentColor"
                      aria-hidden="true"
                      className="w-4 h-4"
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        d="M10.5 19.5L3 12m0 0l7.5-7.5M3 12h18"
                      ></path>
                    </svg>
                    Previous
                  </button>
                  <div className="flex items-center gap-2">
                    {pagination.page > 5 && (
                      <>
                        <button
                          onClick={() =>
                            setPagination({
                              ...pagination,
                              page: 0,
                              skip: 0,
                            })
                          }
                          className={` ${
                            pagination.page === 1 ? "bg-primary text-white" : ""
                          } relative h-10 max-h-[40px] w-10 max-w-[40px] select-none rounded-lg text-center align-middle font-sans text-xs font-medium uppercase shadow-md shadow-gray-900/10 transition-all hover:shadow-lg hover:shadow-gray-900/20 focus:opacity-[0.85] focus:shadow-none active:opacity-[0.85] active:shadow-none disabled:pointer-events-none disabled:opacity-50 disabled:shadow-none`}
                          type="button"
                        >
                          <span className="absolute transform -translate-x-1/2 -translate-y-1/2 top-1/2 left-1/2">
                            1
                          </span>
                        </button>
                        {pagination.page > 6 && <div className="">...</div>}
                      </>
                    )}
                    {Array.from(
                      Array(
                        Math.floor(filteredStudios.length / pagination.take)
                      ).keys()
                    )
                      .slice(
                        pagination.page > 5 ? pagination.page - 5 : 0,
                        pagination.page > 5 ? pagination.page + 1 : 7
                      )
                      .map((i: number) => {
                        return (
                          <>
                            <button
                              onClick={() =>
                                setPagination({
                                  ...pagination,
                                  page: i,
                                  skip: pagination.take * i,
                                })
                              }
                              key={i}
                              className={` ${
                                pagination.page === i
                                  ? "bg-primary text-white"
                                  : ""
                              } relative h-10 max-h-[40px] w-10 max-w-[40px] select-none rounded-lg text-center align-middle font-sans text-xs font-medium uppercase shadow-md shadow-gray-900/10 transition-all hover:shadow-lg hover:shadow-gray-900/20 focus:opacity-[0.85] focus:shadow-none active:opacity-[0.85] active:shadow-none disabled:pointer-events-none disabled:opacity-50 disabled:shadow-none`}
                              type="button"
                            >
                              <span className="absolute transform -translate-x-1/2 -translate-y-1/2 top-1/2 left-1/2">
                                {i + 1}
                              </span>
                            </button>
                          </>
                        );
                      })}
                    {pagination.page <
                      Math.floor(filteredStudios.length / pagination.take) -
                        1 && (
                      <>
                        {pagination.page <
                          Math.floor(filteredStudios.length / pagination.take) -
                            2 && <div className="">...</div>}
                        <button
                          onClick={() =>
                            setPagination({
                              ...pagination,
                              page:
                                Math.floor(
                                  filteredStudios.length / pagination.take
                                ) - 1,
                              skip:
                                pagination.take *
                                Math.floor(
                                  filteredStudios.length / pagination.take
                                ),
                            })
                          }
                          className={` ${
                            pagination.page ===
                            Math.floor(
                              filteredStudios.length / pagination.take
                            ) -
                              1
                              ? "bg-primary text-white"
                              : ""
                          } relative h-10 max-h-[40px] w-10 max-w-[40px] select-none rounded-lg text-center align-middle font-sans text-xs font-medium uppercase shadow-md shadow-gray-900/10 transition-all hover:shadow-lg hover:shadow-gray-900/20 focus:opacity-[0.85] focus:shadow-none active:opacity-[0.85] active:shadow-none disabled:pointer-events-none disabled:opacity-50 disabled:shadow-none`}
                          type="button"
                        >
                          <span className="absolute transform -translate-x-1/2 -translate-y-1/2 top-1/2 left-1/2">
                            {Math.floor(
                              filteredStudios.length / pagination.take
                            )}
                          </span>
                        </button>
                      </>
                    )}
                  </div>
                  <button
                    disabled={
                      pagination.page >=
                      filteredStudios.length / pagination.take - 2
                    }
                    onClick={() =>
                      setPagination({
                        ...pagination,
                        page: pagination.page + 1,
                        skip: pagination.skip + pagination.take,
                      })
                    }
                    className="flex items-center gap-2 px-6 py-3 font-sans text-xs font-bold text-center text-primary uppercase align-middle transition-all rounded-lg select-none hover:bg-gray-900/10 active:bg-gray-900/20 disabled:pointer-events-none disabled:opacity-50 disabled:shadow-none"
                    type="button"
                  >
                    Next
                    <svg
                      xmlns="http://www.w3.org/2000/svg"
                      fill="none"
                      viewBox="0 0 24 24"
                      strokeWidth="2"
                      stroke="currentColor"
                      aria-hidden="true"
                      className="w-4 h-4"
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        d="M13.5 4.5L21 12m0 0l-7.5 7.5M21 12H3"
                      ></path>
                    </svg>
                  </button>
                </div>
              )}
            </>
          )}

          {listType === "LIST" && (
            <>
              <div className="grid gap-6 w-full">
                {list.map((item: any, index: number) => {
                  return <ProductListItem key={index} studio={item} />;
                })}
              </div>
              {/* Pagination */}
              {filteredStudios.length > pagination.take && (
                <div className="flex items-center gap-4 mx-auto mt-3">
                  <button
                    disabled={pagination.page === 0}
                    onClick={() =>
                      setPagination({
                        ...pagination,
                        page: pagination.page - 1,
                        skip: pagination.skip - pagination.take,
                      })
                    }
                    className="flex items-center gap-2 px-6 py-3 font-sans text-xs font-bold text-center text-gray-900 uppercase align-middle transition-all rounded-lg select-none hover:bg-gray-900/10 active:bg-gray-900/20 disabled:pointer-events-none disabled:opacity-50 disabled:shadow-none"
                    type="button"
                  >
                    <svg
                      xmlns="http://www.w3.org/2000/svg"
                      fill="none"
                      viewBox="0 0 24 24"
                      strokeWidth="2"
                      stroke="currentColor"
                      aria-hidden="true"
                      className="w-4 h-4"
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        d="M10.5 19.5L3 12m0 0l7.5-7.5M3 12h18"
                      ></path>
                    </svg>
                    Previous
                  </button>
                  <div className="flex items-center gap-2">
                    {pagination.page > 5 && (
                      <>
                        <button
                          onClick={() =>
                            setPagination({
                              ...pagination,
                              page: 0,
                              skip: 0,
                            })
                          }
                          className={` ${
                            pagination.page === 1 ? "bg-primary text-white" : ""
                          } relative h-10 max-h-[40px] w-10 max-w-[40px] select-none rounded-lg text-center align-middle font-sans text-xs font-medium uppercase shadow-md shadow-gray-900/10 transition-all hover:shadow-lg hover:shadow-gray-900/20 focus:opacity-[0.85] focus:shadow-none active:opacity-[0.85] active:shadow-none disabled:pointer-events-none disabled:opacity-50 disabled:shadow-none`}
                          type="button"
                        >
                          <span className="absolute transform -translate-x-1/2 -translate-y-1/2 top-1/2 left-1/2">
                            1
                          </span>
                        </button>
                        {pagination.page > 6 && <div className="">...</div>}
                      </>
                    )}
                    {Array.from(
                      Array(
                        Math.floor(filteredStudios.length / pagination.take)
                      ).keys()
                    )
                      .slice(
                        pagination.page > 5 ? pagination.page - 5 : 0,
                        pagination.page > 5 ? pagination.page + 1 : 7
                      )
                      .map((i: number) => {
                        return (
                          <>
                            <button
                              onClick={() =>
                                setPagination({
                                  ...pagination,
                                  page: i,
                                  skip: pagination.take * i,
                                })
                              }
                              key={i}
                              className={` ${
                                pagination.page === i
                                  ? "bg-primary text-white"
                                  : ""
                              } relative h-10 max-h-[40px] w-10 max-w-[40px] select-none rounded-lg text-center align-middle font-sans text-xs font-medium uppercase shadow-md shadow-gray-900/10 transition-all hover:shadow-lg hover:shadow-gray-900/20 focus:opacity-[0.85] focus:shadow-none active:opacity-[0.85] active:shadow-none disabled:pointer-events-none disabled:opacity-50 disabled:shadow-none`}
                              type="button"
                            >
                              <span className="absolute transform -translate-x-1/2 -translate-y-1/2 top-1/2 left-1/2">
                                {i + 1}
                              </span>
                            </button>
                          </>
                        );
                      })}
                    {pagination.page <
                      Math.floor(filteredStudios.length / pagination.take) -
                        1 && (
                      <>
                        {pagination.page <
                          Math.floor(filteredStudios.length / pagination.take) -
                            2 && <div className="">...</div>}
                        <button
                          onClick={() =>
                            setPagination({
                              ...pagination,
                              page:
                                Math.floor(
                                  filteredStudios.length / pagination.take
                                ) - 1,
                              skip:
                                pagination.take *
                                Math.floor(
                                  filteredStudios.length / pagination.take
                                ),
                            })
                          }
                          className={` ${
                            pagination.page ===
                            Math.floor(
                              filteredStudios.length / pagination.take
                            ) -
                              1
                              ? "bg-primary text-white"
                              : ""
                          } relative h-10 max-h-[40px] w-10 max-w-[40px] select-none rounded-lg text-center align-middle font-sans text-xs font-medium uppercase shadow-md shadow-gray-900/10 transition-all hover:shadow-lg hover:shadow-gray-900/20 focus:opacity-[0.85] focus:shadow-none active:opacity-[0.85] active:shadow-none disabled:pointer-events-none disabled:opacity-50 disabled:shadow-none`}
                          type="button"
                        >
                          <span className="absolute transform -translate-x-1/2 -translate-y-1/2 top-1/2 left-1/2">
                            {Math.floor(
                              filteredStudios.length / pagination.take
                            )}
                          </span>
                        </button>
                      </>
                    )}
                  </div>
                  <button
                    disabled={
                      pagination.page >=
                      filteredStudios.length / pagination.take - 2
                    }
                    onClick={() =>
                      setPagination({
                        ...pagination,
                        page: pagination.page + 1,
                        skip: pagination.skip + pagination.take,
                      })
                    }
                    className="flex items-center gap-2 px-6 py-3 font-sans text-xs font-bold text-center text-primary uppercase align-middle transition-all rounded-lg select-none hover:bg-gray-900/10 active:bg-gray-900/20 disabled:pointer-events-none disabled:opacity-50 disabled:shadow-none"
                    type="button"
                  >
                    Next
                    <svg
                      xmlns="http://www.w3.org/2000/svg"
                      fill="none"
                      viewBox="0 0 24 24"
                      strokeWidth="2"
                      stroke="currentColor"
                      aria-hidden="true"
                      className="w-4 h-4"
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        d="M13.5 4.5L21 12m0 0l-7.5 7.5M21 12H3"
                      ></path>
                    </svg>
                  </button>
                </div>
              )}
            </>
          )}

          {listType === "MAP" && (
            <iframe
              className="rounded-xl shadow-lg bg-gray-200"
              width="100%"
              height="100%"
              src="https://maps.google.com/maps?width=100%25&amp;height=600&amp;hl=en&amp;q=1%20Grafton%20Street,%20Dublin,%20Ireland+(My%20Business%20Name)&amp;t=&amp;z=14&amp;ie=UTF8&amp;iwloc=B&amp;output=embed"
            >
              <a href="https://www.gps.ie/">gps devices</a>
            </iframe>
            // <APIProvider apiKey={"AIzaSyDliasqNfqXJL2uxLIesAtRkUOdPSASW7c"}>
            //   <Map>
            //     {/* red default marker */}
            //     <AdvancedMarker position={{ lat: 29.5, lng: -81.2 }} />

            //     {/* customized green marker */}
            //     <AdvancedMarker position={{ lat: 29.5, lng: -81.2 }}>
            //       <Pin
            //         background={"#0f9d58"}
            //         borderColor={"#006425"}
            //         glyphColor={"#60d98f"}
            //       />
            //     </AdvancedMarker>

            //     {/* fully customized marker */}
            //     <AdvancedMarker position={{ lat: 29.5, lng: -81.2 }}>
            //       <img
            //         src={require("assets/images/studios/1.jpg")}
            //         width={32}
            //         height={32}
            //       />
            //     </AdvancedMarker>
            //   </Map>
            // </APIProvider>
          )}
        </div>
      </div>
    </div>
  );
}
