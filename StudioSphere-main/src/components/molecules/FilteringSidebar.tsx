import Input from "components/ui/Input";
import AppContext from "context/AppContext";
import { ChangeEvent, useContext, useState } from "react";

export default function FilteringSidebar() {
  const [openedCat, setOpenedCat] = useState<any[]>([]);
  function toggleCat(key: any) {
    openedCat.includes(key)
      ? setOpenedCat([...openedCat.filter((x) => x != key)])
      : setOpenedCat([...openedCat, key]);
  }
  const { equipements, filters, setFilters } = useContext(AppContext);

  function handleChange(event: any) {
    filters.equipements.includes(event.target.name)
      ? setFilters({
          ...filters,
          equipements: filters.equipements.filter(
            (x: any) => x != event.target.name
          ),
        })
      : setFilters({
          ...filters,
          equipements: [...filters.equipements, event.target.name],
        });
  }
  function clearFilter() {
    setFilters({
      searchTerm: "",
      price: null,
      suggestions: [],
      category: null,
      features: [],
      equipements: [],
      distance: null,
      n_rooms: null,
      user_location: null
    });
    setOpenedCat([]);
  }

  return (
    <div className="grid mb-auto gap-6 rounded-xl shadow-lg bg-gray-200 p-6 border-b-4 border-primary">
      <div className="w-full flex items-center justify-between gap-6 rounded-b-xl shadow-lg bg-gray-100 mx-auto px-6 py-2 -mt-7 mb-2 border-t-4 border-primary">
        <h1 className="text-lg font-semibold text-primary">Filtering</h1>
        <button
          onClick={clearFilter}
          className="rounded-full flex items-center gap-2 bg-gray-300 px-3 py-1"
        >
          <span className="text-xs">Clear</span>
          <i className="fa fa-trash text-xs"></i>
        </button>
      </div>

      {/* search by name */}
      <div className="grid mb-auto gap-2">
        <h3 className="font-semibold">Search by name</h3>
        <div className="relative flex items-center w-full px-3">
          <Input
            type={"text"}
            size="sm"
            name={""}
            value={filters.searchTerm}
            placeholder={""}
            onChange={function (e: ChangeEvent<HTMLInputElement>): void {
              setFilters({ ...filters, searchTerm: e.target.value });
            }}
            className={"w-full rounded-full"}
          />
          <i className="absolute right-6 fa-solid fa-magnifying-glass"></i>
        </div>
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
          {[
            "Recording",
            "Production",
            "Vocal Coaching",
            "Branding",
            "Manager",
          ].map((item: any, i: number) => {
            return (
              <button
                onClick={() =>
                  filters.category === item
                    ? setFilters({ ...filters, category: null })
                    : setFilters({ ...filters, category: item })
                }
                className={`${
                  filters.category === item
                    ? "bg-primary text-neutral2"
                    : "bg-gray-100"
                }  rounded-full shadow-lg text-sm font-medium px-4 py-1 text-left`}
              >
                {item}
              </button>
            );
          })}
        </div>
      </div>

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

      {/* N Rooms */}
      <div className="grid mb-auto gap-2">
        <h3 className="font-semibold">Min # Rooms</h3>
        <div className="flex items-center justify-center gap-3 py-2 px-3">
          {[1, 2, 3, 4, 5].map((x) => {
            return (
              <button
                onClick={() => setFilters({ ...filters, n_rooms: x })}
                className={`${filters?.n_rooms >= x && "text-primary"}`}
              >
                <i className="fa-solid fa-person-shelter text-xl"></i>
              </button>
            );
          })}
        </div>
      </div>

      {/* Equipements */}
      <div className="grid mb-auto gap-2">
        <h3 className="font-semibold">Equipements</h3>
        <div className="flex flex-col gap-2 py-2 px-3">
          {Object.entries(equipements).map(([key, value], i) => {
            return (
              <div className="grid">
                <div className="flex items-center gap-3">
                  <input
                    onChange={handleChange}
                    type="checkbox"
                    name={key}
                    checked={filters.equipements.includes(key) ? true : false}
                    className=""
                  />
                  <label htmlFor="" className="text-sm font-medium">
                    <button
                      onClick={() => toggleCat(key)}
                      className="flex items-center gap-0"
                    >
                      {openedCat.includes(key) ? (
                        <i className="fa-solid fa-chevron-down mr-1.5"></i>
                      ) : (
                        <i className="fa-solid fa-chevron-right mr-3"></i>
                      )}
                      <span className="text-sm font-medium text-left">
                        {key}
                      </span>
                    </button>
                  </label>
                </div>

                {openedCat.includes(key) && (
                  <div className="p-2">
                    {Object.entries(value as Object).map(([key, value], i) => {
                      return (
                        <div className="grid">
                          <div className="flex items-center gap-3">
                            <input
                              onChange={handleChange}
                              type="checkbox"
                              name={key}
                              className=""
                            />
                            <label htmlFor="" className="text-sm font-medium">
                              <button
                                onClick={() => toggleCat(key)}
                                className="flex items-center gap-0"
                              >
                                {openedCat.includes(key) ? (
                                  <i className="fa-solid fa-chevron-down mr-1.5"></i>
                                ) : (
                                  <i className="fa-solid fa-chevron-right mr-3"></i>
                                )}
                                <span className="text-sm font-medium text-left">
                                  {key}
                                </span>
                              </button>
                            </label>
                          </div>
                          {openedCat.includes(key) && (
                            <div className="p-2">
                              {(value as Array<any>).map(
                                (item: any, i: number) => {
                                  return (
                                    <div className="flex items-center gap-3">
                                      <input
                                        onChange={handleChange}
                                        type="checkbox"
                                        name={item}
                                        className=""
                                      />
                                      <label
                                        htmlFor=""
                                        className="text-sm font-medium text-left"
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
                    })}
                  </div>
                )}
              </div>
            );
          })}
          {/* {Object.entries(equipements).map(([key, value], i) => {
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
          })} */}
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
    </div>
  );
}
