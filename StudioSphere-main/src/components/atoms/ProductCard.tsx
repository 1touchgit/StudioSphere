import React from "react";
import { Link } from "react-router-dom";

export default function ProductCard({ studio }: any) {
  return (
    <div className="relative group grid gap-0 p-2 shadow-lg bg-gray-100 border-b-4 border-primary rounded-xl w-full">
      <button className="z-40 absolute top-3 right-5 text-neutral2 hover:text-primary p-3">
        <i className="fa-solid fa-bookmark"></i>
      </button>
      <div className="overflow-hidden rounded-lg">
        <img
          src={require(`assets/images/studios/1.jpg`)}
          alt=""
          className="w-full h-48 rounded-lg object-cover shadow-lg group-hover:scale-[1.5] duration-300"
        />
      </div>
      <Link to={"/browse/" + studio?.studio_name} className="grid p-4">
        <h1 className="text-2xl font-bold truncate">{studio?.studio_name}</h1>
        <div className="grid grid-cols-2 items-center mt-2">
          <div className="flex items-center gap-2 text-xs font-semibold rounded-r-lg bg-primary text-neutral2 mr-auto px-6 py-2 -ml-6 -mt-1">
            <i className="fa-solid fa-location-arrow"></i>
            <span className="">5 Miles away</span>
          </div>
          <div className="grid items-center justify-center gap-1">
            <div className="flex items-center">
              <svg
                className="w-4 h-4 text-primary me-1"
                aria-hidden="true"
                xmlns="http://www.w3.org/2000/svg"
                fill="currentColor"
                viewBox="0 0 22 20"
              >
                <path d="M20.924 7.625a1.523 1.523 0 0 0-1.238-1.044l-5.051-.734-2.259-4.577a1.534 1.534 0 0 0-2.752 0L7.365 5.847l-5.051.734A1.535 1.535 0 0 0 1.463 9.2l3.656 3.563-.863 5.031a1.532 1.532 0 0 0 2.226 1.616L11 17.033l4.518 2.375a1.534 1.534 0 0 0 2.226-1.617l-.863-5.03L20.537 9.2a1.523 1.523 0 0 0 .387-1.575Z" />
              </svg>
              <svg
                className="w-4 h-4 text-primary me-1"
                aria-hidden="true"
                xmlns="http://www.w3.org/2000/svg"
                fill="currentColor"
                viewBox="0 0 22 20"
              >
                <path d="M20.924 7.625a1.523 1.523 0 0 0-1.238-1.044l-5.051-.734-2.259-4.577a1.534 1.534 0 0 0-2.752 0L7.365 5.847l-5.051.734A1.535 1.535 0 0 0 1.463 9.2l3.656 3.563-.863 5.031a1.532 1.532 0 0 0 2.226 1.616L11 17.033l4.518 2.375a1.534 1.534 0 0 0 2.226-1.617l-.863-5.03L20.537 9.2a1.523 1.523 0 0 0 .387-1.575Z" />
              </svg>
              <svg
                className="w-4 h-4 text-primary me-1"
                aria-hidden="true"
                xmlns="http://www.w3.org/2000/svg"
                fill="currentColor"
                viewBox="0 0 22 20"
              >
                <path d="M20.924 7.625a1.523 1.523 0 0 0-1.238-1.044l-5.051-.734-2.259-4.577a1.534 1.534 0 0 0-2.752 0L7.365 5.847l-5.051.734A1.535 1.535 0 0 0 1.463 9.2l3.656 3.563-.863 5.031a1.532 1.532 0 0 0 2.226 1.616L11 17.033l4.518 2.375a1.534 1.534 0 0 0 2.226-1.617l-.863-5.03L20.537 9.2a1.523 1.523 0 0 0 .387-1.575Z" />
              </svg>
              <svg
                className="w-4 h-4 text-primary me-1"
                aria-hidden="true"
                xmlns="http://www.w3.org/2000/svg"
                fill="currentColor"
                viewBox="0 0 22 20"
              >
                <path d="M20.924 7.625a1.523 1.523 0 0 0-1.238-1.044l-5.051-.734-2.259-4.577a1.534 1.534 0 0 0-2.752 0L7.365 5.847l-5.051.734A1.535 1.535 0 0 0 1.463 9.2l3.656 3.563-.863 5.031a1.532 1.532 0 0 0 2.226 1.616L11 17.033l4.518 2.375a1.534 1.534 0 0 0 2.226-1.617l-.863-5.03L20.537 9.2a1.523 1.523 0 0 0 .387-1.575Z" />
              </svg>
              <svg
                className="w-4 h-4 text-gray-500 me-1 dark:text-gray-500"
                aria-hidden="true"
                xmlns="http://www.w3.org/2000/svg"
                fill="currentColor"
                viewBox="0 0 22 20"
              >
                <path d="M20.924 7.625a1.523 1.523 0 0 0-1.238-1.044l-5.051-.734-2.259-4.577a1.534 1.534 0 0 0-2.752 0L7.365 5.847l-5.051.734A1.535 1.535 0 0 0 1.463 9.2l3.656 3.563-.863 5.031a1.532 1.532 0 0 0 2.226 1.616L11 17.033l4.518 2.375a1.534 1.534 0 0 0 2.226-1.617l-.863-5.03L20.537 9.2a1.523 1.523 0 0 0 .387-1.575Z" />
              </svg>
            </div>
            <div className="flex items-center">
              <p className="ms-1 text-sm font-medium text-gray-500 dark:text-gray-400">
                4.95
              </p>
              <p className="ms-1 text-sm font-medium text-gray-500 dark:text-gray-400">
                out of
              </p>
              <p className="ms-1 text-sm font-medium text-gray-500 dark:text-gray-400">
                5
              </p>
            </div>
          </div>
        </div>
        {/* <div className="flex flex-wrap gap-3 pt-3">
          {studio?.features.length && studio?.features.map((x: any, index: number) => {
            return (
              <span
                key={index}
                className="rounded-lg shadow-sm bg-gray-300 px-3 py-1 text-xs font-semibold"
              >
                {x}
              </span>
            );
          })}
        </div> */}
        <div className="flex items-center gap-3 mt-3">
          <span className="text-sm font-bold">ROOMS : </span>
          <div className="flex items-center gap-2">
            {Array.from(Array(studio?.n_rooms).keys()).map(() => {
              return <i className="fa-solid fa-person-shelter"></i>;
            })}
          </div>
        </div>
        <p className="mt-2 text-sm">{studio?.bio.slice(0, 70)} ...</p>
        <div className="flex items-center justify-between gap-10 mt-3 mx-auto">
          <div className="">
            <span className="text-3xl font-bold text-primary">
              $ {Math.max(studio?.rooms.map((x: any, i: number) => {return x.room_price}))}
            </span>
            <span className="text-sm"> / hour</span>
          </div>
          <div className="grid">
            {/* <div className="text-center text-sm font-semibold">- {studio?.n_rooms} Rooms -</div> */}
            <div className="grid place-items-center rounded-lg shadow-lg bg-primary text-neutral2 p-2 px-3">
              <span className="text-xs font-semibold">Max Capacity</span>
              <span className="font-bold">{Math.max(studio?.rooms.map((x: any, i: number) => {return x.room_capacity}))} people</span>
            </div>
          </div>
        </div>
      </Link>
    </div>
  );
}
