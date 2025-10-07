import React from "react";

export default function Statistics() {
  const statistics = [
    {
      name: "Talented Artists trusted us to take of towards infinity ..",
      value: "+10 K",
    },
    {
      name: "Recording Studios ready to embrace your success ..",
      value: "+3 K",
    },
    {
      name: "Amazing Songs Produced with creativity and love ...",
      value: "+25 K",
    },
    {
      name: "Complains or negative feedback",
      value: "0",
    },
  ];
  return (
    <div className="grid md:grid-cols-4 p-6 md:px-40">
      {statistics.map((x: any, index: number) => {
        return (
          <div className="flex items-center">
            <div className="grid gap-3 text-center mx-auto px-10">
              {x.icon}
              <span className="text-3xl font-bold font-poppins">{x.value}</span>
              <div className="h-1 w-20 bg-primary mx-auto"></div>
              <p className="text-gray-500">{x.name}</p>
            </div>
            {index != statistics.length - 1 && (
              <div className="py-10 h-full">
                <div className="h-full w-0.5 bg-gray-300 "></div>
              </div>
            )}
          </div>
        );
      })}
    </div>
  );
}
