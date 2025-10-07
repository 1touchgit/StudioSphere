import PageTitle from "components/atoms/PageTitle";
import ContactForm from "components/molecules/ContactForm";
import React from "react";

export default function Contact() {
  return (
    <div className="flex flex-col h-full w-full">
      <PageTitle title={"Contact Us"} />
      <div className="grid place-items-center w-full h-full">
        <div className="z-20 -mt-16">
          <ContactForm />
        </div>
      </div>
    </div>
  );
}
