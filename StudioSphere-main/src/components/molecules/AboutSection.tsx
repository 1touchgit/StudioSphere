import React from "react";

export default function AboutSection() {
  return (
    <div className="grid md:grid-cols-2 items-start p-6 md:px-40 py-20 bg-gray-200">
      <div className="grid gap-3 -mr-20">
        <span className="font-semibold text-xl text-gray-500">
          When the singer disappears, the lyrics remains...
        </span>
        <div className="bg-primary h-1 w-20"></div>
        <h1 className="font-bold text-4xl text-primary uppercase mt-3">
          Leading to the song of heart...
        </h1>
        <blockquote className="flex items-start gap-6 md:text-md italic px-3 xl:px-10">
          <svg
            className="w-20 h-20 text-primary mb-4"
            aria-hidden="true"
            xmlns="http://www.w3.org/2000/svg"
            fill="currentColor"
            viewBox="0 0 18 14"
          >
            <path d="M6 0H2a2 2 0 0 0-2 2v4a2 2 0 0 0 2 2h4v1a3 3 0 0 1-3 3H2a1 1 0 0 0 0 2h1a5.006 5.006 0 0 0 5-5V2a2 2 0 0 0-2-2Zm10 0h-4a2 2 0 0 0-2 2v4a2 2 0 0 0 2 2h4v1a3 3 0 0 1-3 3h-1a1 1 0 0 0 0 2h1a5.006 5.006 0 0 0 5-5V2a2 2 0 0 0-2-2Z" />
          </svg>
          <p className="text-gray-500">
            Sing as if nobody is listening. Enjoy each rythm along the way that
            takes you into the unknown space. Let go and allow your life play
            out its sounds on the edge of time like dew drops on the tip of a
            leaf…melt into the moment that is available!
          </p>
        </blockquote>
      </div>
      <div className="relative">
        <div className=" grid justify-end w-full h-full -mb-40">
          <img
            src={require("assets/images/img4.jpg")}
            alt=""
            className="w-80 h-[400px] object-cover border-8 border-primary"
          />
        </div>
        <div className="absolute -bottom-20 left-28 grid gap-2">
          <span className="font-semibold text-xl text-gray-600 font-greatVibes pl-6">Vaslav Nijinsky</span>
          <div className="h-1 w-60 bg-primary ml-auto ml-16"></div>
        </div>
      </div>
    </div>
  );
}
