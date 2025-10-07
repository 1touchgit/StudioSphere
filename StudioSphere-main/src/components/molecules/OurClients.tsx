import SectionTitle from "components/atoms/SectionTitle";

export default function OurClients() {
    const clients = [
        {
            name: 'Tina Montana',
            image: '1.jpg'
        },
        {
            name: 'Kanny Rodman',
            image: '2.jpg'
        },
        {
            name: 'Lady Marta',
            image: '3.jpg'
        },
        {
            name: 'Moran T.',
            image: '4.jpg'
        },
    ]
  return (
    <div className="flex flex-col gap-6 p-6 md:px-40 md:py-20 !pb-40 bg-gray-800 text-neutral2">
      <SectionTitle title="Clients" subtitle="Artists Trust Us" />
      <div className="grid md:grid-cols-4 gap-6">
        {clients.map((item: any, index: number) => {
          return (
            <div className="relative group overflow-hidden pl-10">
              <h1 className="z-20 w-60 absolute bottom-28 -left-24 font-extrabold text-3xl -rotate-90 duration-300 group-hover:rotate-0 group-hover:bottom-3 group-hover:left-6">
                {item?.name}
              </h1>
              <img
                src={require("assets/images/avatars/artists/"+item?.image)}
                alt=""
                className="group-hover:scale-[1.5] group-hover:brightness-50 duration-300 "
              />
            </div>
          );
        })}
      </div>
    </div>
  );
}
