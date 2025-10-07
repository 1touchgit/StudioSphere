import Button from "components/ui/Button";
import React from "react";

export default function OurServices() {
  const services = [
    {
      name: "Live Instruments",
      icon: <i className="fa-solid fa-person-chalkboard"></i>,
      description:
        "Curabitur fermentum vitae eros eu porta. Curabitur et risus egestas, vulputate lacus eget.",
    },
    {
      name: "Multiple Studios",
      icon: <i className="fa-solid fa-city"></i>,
      description:
        "Curabitur fermentum vitae eros eu porta. Curabitur et risus egestas, vulputate lacus eget.",
    },
    {
      name: "Professional Equipment",
      icon: <i className="fa-solid fa-guitar"></i>,
      description:
        "Curabitur fermentum vitae eros eu porta. Curabitur et risus egestas, vulputate lacus eget.",
    },
    {
      name: "Own Arrangements",
      icon: <i className="fa-solid fa-file-signature"></i>,
      description:
        "Curabitur fermentum vitae eros eu porta. Curabitur et risus egestas, vulputate lacus eget.",
    },
    {
      name: "Extra Sound-Quality",
      icon: <i className="fa-solid fa-ear-listen"></i>,
      description:
        "Curabitur fermentum vitae eros eu porta. Curabitur et risus egestas, vulputate lacus eget.",
    },
    {
      name: "Rights Protection",
      icon: <i className="fa-solid fa-file-shield"></i>,
      description:
        "Curabitur fermentum vitae eros eu porta. Curabitur et risus egestas, vulputate lacus eget.",
    },
  ];
  return (
    <div className="flex flex-col gap-10 p-6 md:px-40 md:py-20 bg-white">
      <h1 className="font-extrabold text-3xl text-center font-poppins">
        {/* Fusce et ligula scelerisque, facilisis elit eget, semper lectus. Donec
        varius arcu augue, in egestas leo ornare eget. Phasellus commodo pretium
        ante a congue. Ut quam dolor, egestas.{" "} */}
        Your Voice to be Heard ! <br />Focus on you, everything else is handled ..

      </h1>
      <div className="grid grid-cols-4 gap-3">
        <div className="grid gap-3">
          {services.map((item: any, index: number) => {
            if (index < 3)
              return (
                <div key={index} className="flex gap-6">
                  <div className="text-3xl text-primary">{item.icon}</div>
                  <div className="flex flex-col gap-2">
                    <h1 className="font-extrabold text-xl">{item.name}</h1>
                    <p className="text-sm">{item.description}</p>
                  </div>
                </div>
              );
          })}
        </div>
        <div className="relative grid place-items-center md:col-span-2">
          <img src={require("assets/images/about.png")} alt="" className="" />
          <img
            src={require("assets/images/guitar.png")}
            alt=""
            className="absolute w-32 bottom-0 right-40 rotate-[15deg]"
          />
        </div>
        <div className="grid gap-3">
          {services.map((item: any, index: number) => {
            if (index > 2)
              return (
                <div key={index} className="flex gap-6">
                  <div className="text-3xl text-primary">{item.icon}</div>
                  <div className="flex flex-col gap-2">
                    <h1 className="font-extrabold text-xl">{item.name}</h1>
                    <p className="text-sm">{item.description}</p>
                  </div>
                </div>
              );
          })}
        </div>
      </div>
      <Button isAction size="lg" className="mx-auto">
        Explore Now
      </Button>
    </div>
  );
}
