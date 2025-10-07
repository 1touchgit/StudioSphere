import React from "react";

export default function SectionTitle({ title, subtitle }: any) {
  return (
    <div className="grid text-center mb-10 font-poppins">
      <span className="text-primary text-lg font-semibold">- {title} -</span>
      <h1 className="font-extrabold text-3xl">{subtitle}</h1>
    </div>
  );
}
