import AppContext from "context/AppContext";
import { useContext, useState } from "react";

export default function FilteringSidebar() {
  const [openedCat, setOpenedCat] = useState<any[]>([]);
  function toggleCat(key: any) {
    openedCat.includes(key)
      ? setOpenedCat([...openedCat.filter((x) => x != key)])
      : setOpenedCat([...openedCat, key]);
  }
  const { equipements, filters, setFilters } = useContext(AppContext);

  function handleChange(event: any) {
    setFilters({
      ...filters,
      equipements: [...equipements, event.target.value],
    });
  }

  return (
    <div className="grid mb-auto gap-6 rounded-xl shadow-lg bg-gray-200 p-6 border-b-4 border-primary">
      <div className="w-full flex items-center justify-between gap-6 rounded-b-xl shadow-lg bg-gray-100 mx-auto px-6 py-2 -mt-7 mb-2 border-t-4 border-primary">
        <h1 className="text-lg font-semibold text-primary">Filtering</h1>
        <button className="rounded-full flex items-center gap-2 bg-gray-300 px-3 py-1">
          <span className="text-xs">Clear</span>
          <i className="fa fa-trash text-xs"></i>
        </button>
      </div>

      {/* Price */}
      <div className="grid mb-auto gap-2">
        <h3 className="font-semibold">Price</h3>
        <div className="grid grid-cols-4 bg-gray-100 rounded-full shadow-lg divide-x-2 divide-primary py-2 px-3">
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

      {/* Suggestions */}
      {/* <div className="grid mb-auto gap-2">
        <h3 className="font-semibold">Suggestions</h3>
        <div className="flex flex-col gap-2 py-2 px-3">
          <div className="flex items-center gap-3">
            <input type="checkbox" className="" />
            <label htmlFor="" className="text-sm font-medium">
              Open Now
            </label>
          </div>
          <div className="flex items-center gap-3">
            <input type="checkbox" className="" />
            <label htmlFor="" className="text-sm font-medium">
              For Kids
            </label>
          </div>
          <div className="flex items-center gap-3">
            <input type="checkbox" className="" />
            <label htmlFor="" className="text-sm font-medium">
              For Groups
            </label>
          </div>
          <div className="flex items-center gap-3">
            <input type="checkbox" className="" />
            <label htmlFor="" className="text-sm font-medium">
              Full Bar
            </label>
          </div>
        </div>
      </div> */}

      {/* Category */}
      <div className="grid mb-auto gap-2">
        <h3 className="font-semibold">Category</h3>
        <div className="flex flex-col gap-2 py-2 px-3">
          <button
            onClick={() => setFilters({ ...filters, category: "Recording" })}
            className={`${
              filters.category === "Recording"
                ? "bg-primary text-neutral2"
                : "bg-gray-100"
            }  rounded-full shadow-lg text-sm font-medium px-4 py-1 text-left`}
          >
            Recording
          </button>
          <button
            onClick={() => setFilters({ ...filters, category: "Production" })}
            className={`${
              filters.category === "Production"
                ? "bg-primary text-neutral2"
                : "bg-gray-100"
            }  rounded-full shadow-lg text-sm font-medium px-4 py-1 text-left`}
          >
            Production
          </button>
          <button
            onClick={() =>
              setFilters({ ...filters, category: "Vocal Coaching" })
            }
            className={`${
              filters.category === "Vocal Coaching"
                ? "bg-primary text-neutral2"
                : "bg-gray-100"
            }  rounded-full shadow-lg text-sm font-medium px-4 py-1 text-left`}
          >
            Vocal Coaching
          </button>
          <button
            onClick={() => setFilters({ ...filters, category: "Branding" })}
            className={`${
              filters.category === "Branding"
                ? "bg-primary text-neutral2"
                : "bg-gray-100"
            }  rounded-full shadow-lg text-sm font-medium px-4 py-1 text-left`}
          >
            Branding
          </button>
          <button
            onClick={() => setFilters({ ...filters, category: "Manager" })}
            className={`${
              filters.category === "Manager"
                ? "bg-primary text-neutral2"
                : "bg-gray-100"
            }  rounded-full shadow-lg text-sm font-medium px-4 py-1 text-left`}
          >
            Manager
          </button>
        </div>
      </div>

      {/* Equipements */}
      <div className="grid mb-auto gap-2">
        <h3 className="font-semibold">Equipements</h3>
        <div className="flex flex-col gap-2 py-2 px-3">
          {Object.entries(equipements).map(([key, value], i) => {
            return (
              <div className="grid">
                <button
                  onClick={() => toggleCat(key)}
                  className="flex items-center gap-0"
                >
                  {openedCat.includes(key) ? (
                    <i className="fa-solid fa-chevron-down mr-1.5"></i>
                  ) : (
                    <i className="fa-solid fa-chevron-right mr-3"></i>
                  )}
                  <span className="text-sm font-medium">{key}</span>
                </button>
                {openedCat.includes(key) && (
                  <div className="pl-3 py-2">
                    {!(value instanceof Array)
                      ? Object.entries(value as Object).map(
                          ([key, value], i) => {
                            return (
                              <div className="grid">
                                <button
                                  onClick={() => toggleCat(key)}
                                  className="flex items-center gap-0"
                                >
                                  {openedCat.includes(key) ? (
                                    <i className="fa-solid fa-chevron-down mr-1.5"></i>
                                  ) : (
                                    <i className="fa-solid fa-chevron-right mr-3"></i>
                                  )}
                                  <span className="text-sm font-medium">
                                    {key}
                                  </span>
                                </button>
                                {openedCat.includes(key) && (
                                  <div className="pl-3 py-2">
                                    {!(value instanceof Array)
                                      ? Object.entries(value as Object).map(
                                          ([key, value], i) => {
                                            return (
                                              <div className="grid">
                                                <button
                                                  onClick={() => toggleCat(key)}
                                                  className="flex items-center gap-0"
                                                >
                                                  {openedCat.includes(key) ? (
                                                    <i className="fa-solid fa-chevron-down mr-1.5"></i>
                                                  ) : (
                                                    <i className="fa-solid fa-chevron-right mr-3"></i>
                                                  )}
                                                  <span className="text-sm font-medium">
                                                    {key}
                                                  </span>
                                                </button>
                                                {openedCat.includes(key) && (
                                                  <div className="pl-3 py-2">
                                                    {!(value instanceof Array)
                                                      ? Object.entries(
                                                          value as Object
                                                        ).map(
                                                          ([key, value], i) => {
                                                            return (
                                                              <div className="grid">
                                                                <button
                                                                  onClick={() =>
                                                                    toggleCat(
                                                                      key
                                                                    )
                                                                  }
                                                                  className="flex items-center gap-0"
                                                                >
                                                                  {openedCat.includes(
                                                                    key
                                                                  ) ? (
                                                                    <i className="fa-solid fa-chevron-down mr-1.5"></i>
                                                                  ) : (
                                                                    <i className="fa-solid fa-chevron-right mr-3"></i>
                                                                  )}
                                                                  <span className="text-sm font-medium">
                                                                    {key}
                                                                  </span>
                                                                </button>
                                                                {openedCat.includes(
                                                                  key
                                                                ) && (
                                                                  <div className="pl-3 py-2">
                                                                    {!(
                                                                      value instanceof
                                                                      Array
                                                                    )
                                                                      ? Object.entries(
                                                                          value as Object
                                                                        ).map(
                                                                          (
                                                                            [
                                                                              key,
                                                                              value,
                                                                            ],
                                                                            i
                                                                          ) => {
                                                                            return (
                                                                              <div className="grid">
                                                                                <button
                                                                                  onClick={() =>
                                                                                    toggleCat(
                                                                                      key
                                                                                    )
                                                                                  }
                                                                                  className="flex items-center gap-0"
                                                                                >
                                                                                  {openedCat.includes(
                                                                                    key
                                                                                  ) ? (
                                                                                    <i className="fa-solid fa-chevron-down mr-1.5"></i>
                                                                                  ) : (
                                                                                    <i className="fa-solid fa-chevron-right mr-3"></i>
                                                                                  )}
                                                                                  <span className="text-sm font-medium">
                                                                                    {
                                                                                      key
                                                                                    }
                                                                                  </span>
                                                                                </button>
                                                                                {openedCat.includes(
                                                                                  key
                                                                                ) && (
                                                                                  <div className="pl-3 py-2">
                                                                                    {!(
                                                                                      value instanceof
                                                                                      Array
                                                                                    )
                                                                                      ? Object.entries(
                                                                                          value as Object
                                                                                        ).map(
                                                                                          (
                                                                                            [
                                                                                              key,
                                                                                              value,
                                                                                            ],
                                                                                            i
                                                                                          ) => {
                                                                                            return (
                                                                                              <div className="">
                                                                                                {
                                                                                                  value
                                                                                                }
                                                                                              </div>
                                                                                            );
                                                                                          }
                                                                                        )
                                                                                      : (
                                                                                          value as Array<any>
                                                                                        ).map(
                                                                                          (
                                                                                            item: any,
                                                                                            i: number
                                                                                          ) => {
                                                                                            return (
                                                                                              <div className="flex items-center gap-3">
                                                                                                <input
                                                                                                  onChange={
                                                                                                    handleChange
                                                                                                  }
                                                                                                  type="checkbox"
                                                                                                  className=""
                                                                                                />
                                                                                                <label
                                                                                                  htmlFor=""
                                                                                                  className="text-sm font-medium"
                                                                                                >
                                                                                                  {
                                                                                                    item
                                                                                                  }
                                                                                                </label>
                                                                                              </div>
                                                                                            );
                                                                                          }
                                                                                        )}
                                                                                  </div>
                                                                                )}
                                                                              </div>
                                                                            );
                                                                          }
                                                                        )
                                                                      : (
                                                                          value as Array<any>
                                                                        ).map(
                                                                          (
                                                                            item: any,
                                                                            i: number
                                                                          ) => {
                                                                            return (
                                                                              <div className="flex items-center gap-3">
                                                                                <input
                                                                                  type="checkbox"
                                                                                  className=""
                                                                                />
                                                                                <label
                                                                                  htmlFor=""
                                                                                  className="text-sm font-medium"
                                                                                >
                                                                                  {
                                                                                    item
                                                                                  }
                                                                                </label>
                                                                              </div>
                                                                            );
                                                                          }
                                                                        )}
                                                                  </div>
                                                                )}
                                                              </div>
                                                            );
                                                          }
                                                        )
                                                      : (
                                                          value as Array<any>
                                                        ).map(
                                                          (
                                                            item: any,
                                                            i: number
                                                          ) => {
                                                            return (
                                                              <div className="flex items-center gap-3">
                                                                <input
                                                                  type="checkbox"
                                                                  className=""
                                                                />
                                                                <label
                                                                  htmlFor=""
                                                                  className="text-sm font-medium"
                                                                >
                                                                  {item}
                                                                </label>
                                                              </div>
                                                            );
                                                          }
                                                        )}
                                                  </div>
                                                )}
                                              </div>
                                            );
                                          }
                                        )
                                      : (value as Array<any>).map(
                                          (item: any, i: number) => {
                                            return (
                                              <div className="flex items-center gap-3">
                                                <input
                                                  type="checkbox"
                                                  className=""
                                                />
                                                <label
                                                  htmlFor=""
                                                  className="text-sm font-medium"
                                                >
                                                  {item}
                                                </label>
                                              </div>
                                            );
                                          }
                                        )}
                                  </div>
                                )}
                              </div>
                            );
                          }
                        )
                      : (value as Array<any>).map((item: any, i: number) => {
                          return (
                            <div className="flex items-center gap-3">
                              <input type="checkbox" className="" />
                              <label htmlFor="" className="text-sm font-medium">
                                {item}
                              </label>
                            </div>
                          );
                        })}
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </div>

      {/* Features */}
      {/* <div className="grid mb-auto gap-2">
        <h3 className="font-semibold">Features</h3>
        <div className="flex flex-col gap-2 py-2 px-3">
          <div className="flex items-center gap-3">
            <input type="checkbox" className="" />
            <label htmlFor="" className="text-sm font-medium">
              Accepts Credit Cards
            </label>
          </div>
          <div className="flex items-center gap-3">
            <input type="checkbox" className="" />
            <label htmlFor="" className="text-sm font-medium">
              Live Instruments
            </label>
          </div>
          <div className="flex items-center gap-3">
            <input type="checkbox" className="" />
            <label htmlFor="" className="text-sm font-medium">
              Offers Discount
            </label>
          </div>
          <div className="flex items-center gap-3">
            <input type="checkbox" className="" />
            <label htmlFor="" className="text-sm font-medium">
              Open to All
            </label>
          </div>
        </div>
      </div> */}

      {/* Distance */}
      <div className="grid mb-auto gap-2">
        <h3 className="font-semibold">Distance</h3>
        <div className="flex flex-col gap-2 py-2 px-3">
          <div className="flex items-center gap-3">
            <input type="radio" className="" />
            <label htmlFor="" className="text-sm font-medium">
              Within 4 blocks
            </label>
          </div>
          <div className="flex items-center gap-3">
            <input type="radio" className="" />
            <label htmlFor="" className="text-sm font-medium">
              Walking (1 mi.)
            </label>
          </div>
          <div className="flex items-center gap-3">
            <input type="radio" className="" />
            <label htmlFor="" className="text-sm font-medium">
              Biking (2 mi.)
            </label>
          </div>
          <div className="flex items-center gap-3">
            <input type="radio" className="" />
            <label htmlFor="" className="text-sm font-medium">
              Dricing (5 mi.)
            </label>
          </div>
        </div>
      </div>
    </div>
  );
}
