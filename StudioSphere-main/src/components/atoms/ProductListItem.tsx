import { Rating, Tooltip } from "flowbite-react";
import React from "react";
import { Link } from "react-router-dom";

export default function ProductListItem({ studio }: any) {
  return (
    <Link
      to={studio?.studio_name}
      className="flex items-center gap-6 p-6 shadow-lg bg-gray-100 border border-gray-300 rounded-xl w-full"
    >
      <img
        src={require(`assets/images/studios/1.jpg`)}
        alt=""
        className="w-40 h-40 rounded-lg"
      />
      <div className="grid md:grid-cols-2 gap-10">
        <div className="grid">
          <h1 className="text-2xl font-bold">{studio?.studio_name}</h1>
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
          {/* <div className="flex items-center gap-2 text-xs font-semibold rounded-r-lg bg-primary text-neutral2 mr-auto px-6 py-1 -ml-6 mt-2">
            <i className="fa-solid fa-location-arrow"></i>
            <span className="">5 Miles away</span>
          </div> */}
          {/* <div className="flex flex-wrap gap-3 pt-3">
            {studio?.features.length && studio?.features.map((x: any) => {
              return (
                <span className="rounded-lg shadow-sm bg-gray-300 px-3 py-1 text-xs font-semibold">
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
          {/* <div className="text-left text-sm font-semibold pt-2">
            - {studio?.n_rooms} Rooms -
          </div> */}
          <p className="pt-2 text-sm">{studio?.bio.slice(0, 70)} ...</p>
          <div className="flex items-center gap-3 mt-3 mr-auto">
            <div className="flex items-center gap-2 rounded-lg shadow-lg bg-primary text-neutral2 p-2 px-3">
              <span className="text-xs font-semibold">Max Capacity :</span>
              <span className="font-bold">10 people</span>
            </div>
            <div className="">
              <span className="text-3xl font-bold text-primary">$120</span>
              <span className="text-sm"> / hour</span>
            </div>
          </div>
        </div>
        <div className="box flex flex-col justify-center w-full max-xl:max-w-3xl mx-auto">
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
      <div className="grid -gap-y-3">
        <Tooltip content="Save" placement="left">
          <button className="z-40 w-10 text-primary px-3 py-2 hover:bg-primary hover:text-neutral2 rounded-xl">
            <i className="fa-solid fa-bookmark "></i>
          </button>
        </Tooltip>
        <Tooltip content="Share" placement="left">
          <button className="z-40 w-10 text-primary px-3 py-2 hover:bg-primary hover:text-neutral2 rounded-xl">
            <i className="fa-solid fa-share-from-square"></i>
          </button>
        </Tooltip>
      </div>
    </Link>
  );
}
