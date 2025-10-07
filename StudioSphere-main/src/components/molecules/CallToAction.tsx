import React, { useContext } from "react";
import AppContext from "context/AppContext";
import Button from "components/ui/Button";

export default function CallToAction() {
  return (
    <div className="grid place-items-center bg-gradient-to-l from-primary1 to-primary2 text-neutral2 px-6 md:px-20 py-10 gap-3 shadow-lg">
      <h1 className="text-3xl font-bold text-center">
        Do Not Pay Until Satisfied !
      </h1>
      <p className="text-center ">
        We walk you into a secure process to ensure you satisfaction{" "}
        <br className="hidden md:block" /> before receiving any paiements from
        you.
      </p>
      {/* <button className="bg-neutral text-neutral2 rounded-xl font-semibold uppercase px-16 py-3 hover:bg-neutral-600 duration-75 mt-4 animate-wiggle">
          Hire Us Now
        </button> */}
      <div className="pt-6 pb-5 animate-wiggle">
        <Button size="lg" className="uppercase"> 
          Hire Us Now
        </Button>
      </div>
    </div>
  );
}
