import PageTitle from "components/atoms/PageTitle";
import Button from "components/ui/Button";
import Input from "components/ui/Input";
import TextArea from "components/ui/TextArea";
import AppContext from "context/AppContext";
import { Tabs } from "flowbite-react";
import React, { useContext, useState } from "react";

export default function NewStudioSignUp() {
  const [openedCat, setOpenedCat] = useState<any[]>([]);
  function toggleCat(key: any) {
    openedCat.includes(key)
      ? setOpenedCat([...openedCat.filter((x) => x != key)])
      : setOpenedCat([...openedCat, key]);
  }
  const { filteredStudios, equipements } = useContext(AppContext);
  // const [studio, setStudio] = useState<any>(filteredStudios[2]);

  const [newStudio, setNewStudio] = useState<any>({
    studio_name: "42nd Street Recording Studio",
    website: "https://www.42ndstreetstudios.com/",
    phone_number: "9548301608",
    city: "Fort Lauderdale",
    email: "marcloreng@gmail.com",
    address: "548 NE 42ND Street, Fort Lauderdale, FL  33334",
    bio: "42nd Street Studios is a professional recording studio located in Fort Lauderdale, FL featuring the best of both vintage analog and modern digital tools. Music is our passion, and we focus on making a big sound in an intimate setting. FOUNDED in 1993 and located in Fort Lauderdale Fl, 42nd Street Recording Studios is a full service recording facility, located just minutes from almost anywhere in South Florida. With over 25 years in the recording industry, 42nd Street Studios has vast experience in all genres. We can take your project through all the stages of production from tracking & editing to mixing and mastering,  Using a combination of the very latest in State-Of-The-Art as well as vintage gear, we can achieve any sound from Modern to Old School.  Our great atmosphere, carefully designed acoustic environment, and our skilled and experienced technical staff has earned 42nd Street Studios its place as one of the best studios in South Florida.",
    n_rooms: 0.0,
    rooms: [
      // {
      //   room_name: "LIVE ROOM",
      //   room_details:
      //     "The House is a professional recording studio located in Hollywood, FL, featuring the best of modern digital tools. Music is our passion, and we focus on making a big sound in an intimate setting. Our mission is to help beginning artist reach their full potential by offering music production services that are geared towards positivity, spirituality, and encouragement. We believe that all beginning artist should have a strong foundation and a great atmosphere to create. We also understand that the cost of being creative these days can be haunting and discouraging, but here at WesTheTech Productions we make making music easy and affordable. ",
      //   room_price: 65.0,
      //   room_capacity: 17.0,
      //   room_console: "TRIDENT 70",
      //   room_monitors:
      //     "Genelec 1031 AP Active Monitors\n\nYamaha NS-10 M Passive Monitors w/Hafler power amp",
      //   room_microphones:
      //     "Vintage Neumann U-87\n\nNeumann KM184 condenser mics\n\nBock 195\n\nAKG 414's, 451's\n\nColes 4038 Ribbon mics\n\nShure SM 7b\n\nAudio Technica AT 2035's\n\nSennheiser MD 421's\n\nShure Beta series, 52, 57's",
      //   room_outboardGear:
      //     "Great River MP2 NV Dual Mono Neve 1073 mic pre's\n\nADL 1000 LA-2A Clone Tube Compressor\n\nStereo Pair Empirical Labe ELX8 Compressors\n\nUREI LA-4A Compressor/Limiter\n\nAvalon 737 sp  Class A Tube Channel Strip\n\nWARM AUDIO 1176 LN Limiter\n\nAPI 512 c Mic Pre's\n\nAPI 525 EQs\n\nDBX 160 Compressor/Limiters\n\nORAM Octasonic 8 Channel Precision OPTO Mic Pre's\n\nLexicon PCM 70 Reverb",
      //   room_plugins:
      //     "Over 200 industry level plugins from Waves Audio, Antares Auto-Tune",
      //   room_instruments:
      //     "Apple MAC PRO Intel running PRO-TOOLS 10 and MOTU Digital Performer 10, Logic Pro X\n\nWAVES Mercury Bundle plugins \n\nAntares Auto Tune PSP, Soundtoys,\n\nKontakt Output, Izotope IK Multimedia T-Racks\n\nAddictive Keys / Drums Virtual Instruments\n\nSPL Mixdream XP Class A Analog Summing Mixer\nTriton Pro X 88 key Weighted Keyboard\n\nYamaha Motif ES 6\n\nYamaha CS1X\n\nProteus 2000 / Mo Phatt Module\n\nVarious Guitars\n\nCountryman DIs\n\nPearl EXR Drum Kit",
      //   equipement_list: {
      //     "Studio & Recording": {
      //       Recording: {
      //         "Audio Interfaces": [
      //           "Motu HD 192 i/o's with 24 simultaneous inputs and unlimited track capability up to 192k",
      //         ],
      //       },
      //     },
      //   },
      //   equipement_link: "https://www.42ndstreetstudios.com/equipment",
      //   promotional_info:
      //     "https://www.42ndstreetstudios.com/#:~:text=%C2%A0RECORDING%20STUDIOS-,CLIENTS,-Over%20the%20years",
      //   package:
      //     "Recording Rates:\n* $65/hr with a reduction to $60/hr with a purchase of at least 4 hrs.\n\n* mixing rates are the same as above but negotiable for a whole CD.\n\n* $80.00 for mastering per song but negotiable for a whole CD\n\nRehearsal Rates:\n* $50 for 2hr (min.)\n\n* $25 for each additional hour\n\n* Bass pedal and cymbal rentals is $10.00 per session.\n\n(bass drum and 4 toms included, also includes Bass Amp)\n\n* includes a 16 channel Mackie Mixer with compression and reverb, EV monitor",
      //   others:
      //     'SE Reflexion Filter (full size), "The Mic Thing" & Acoustically Treated Booth for Vocals and Acoustic Guitar/Instrument Tracking.',
      // },
    ],
  });

  const [file, setFile] = useState<any>();
  function handleChange(e: any) {
    console.log(e.target.files);
    setFile(URL.createObjectURL(e.target.files[0]));
  }

  return (
    <div className="flex flex-col h-full w-full">
      <PageTitle title={"Sign Up for New Studio"} />
      <div className="z-40 grid gap-10 w-full p-6 md:p-10 md:px-20 -mt-[85px]">
        <div className="relative mb-14 pb-20 shadow-lg rounded-xl bg-gray-200 p-10">
          <div className="grid md:grid-cols-3 gap-10">
            {/* sidebar */}
            <div className="flex flex-col gap-10">
              <div className="grid gap-3">
                <div className="rounded-lg overflow-hidden">
                  <div className="bg-white border border-dashed border-primary grid place-items-center w-full h-[300px] object-cover rounded-lg shadow-lg duration-300">
                    <div className="grid">
                      {file ? (
                        <img src={file} />
                      ) : (
                        <>
                          <input
                            type="file"
                            onChange={handleChange}
                            className="cursor-pointer absolute top-0 bottom-0 left-0 right-0 opacity-0"
                          />
                          <img
                            src={
                              "data:image/png;base64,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"
                            }
                            alt=""
                            className="w-40"
                          />
                          <span className="font-bold">Choose images ..</span>
                          <span className="text-sm text-gray-500">
                            Spported files : JPG, PNG
                          </span>
                        </>
                      )}
                    </div>
                  </div>
                </div>
                <div className="grid grid-cols-3 gap-3">
                  {[1, 2, 3].map((item: any, index: number) => {
                    return (
                      <button className="h-32 bg-white border border-dashed border-primary grid place-items-center w-full h-[300px] object-cover rounded-lg shadow-lg duration-300">
                        <div className="grid">
                          <img
                            src={
                              "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAARMAAAC3CAMAAAAGjUrGAAAAdVBMVEX///8AAAChoaFxcXHl5eVra2vp6emOjo76+vpkZGRZWVkEBAT5+fnAwMDx8fGdnZ2UlJRHR0fPz89TU1MaGhrCwsLe3t5LS0uxsbHJycmHh4dCQkKpqanY2Ng5OTkwMDB9fX0gICAnJycRERGBgYEdHR23t7dmBPJSAAAF6UlEQVR4nO2diXaqMBCGg1hFoeDaKu7a2/d/xAuSkACBymY69v/OPb3WhZP5nZlkslDGAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAABgntF6P9i/f5huxu/BD64WZzJY+Kab8xsYWFnm4/Uf18X/tDQc7c3fDaTRyrJcnSpxIAULz3T7DODFkpRpcneY8XpkupFPZiJsd9MfRU5RIDmmW/o0tuWBk2MVBZLp1j6HY+ocs8PwsLFP1cLMw9cPpEMSNq41FbnUfw8/lWDScIkC6ZUz71h8/5ln/cVgeqv0l8v0dXukI7dRMxT52JyrdbE+w1cc2jlaN5H463BpVUaS+3JDuwW3LKx4j7cIJpcST0mEukWB9DoOE3Cr3n94nxMF0rVEF85k/ZQW948YsD30LY/W43lVHO1eI4i4NbfHP7EYTP6VRtGgv5Y+jQ9u0LnWp5zhxj7qdKnOS0TYcFM29T8aBdJOE0f0PcXmljRMBFGP9JaPoEO3LXw+x9rppMjw+3xU/GXXVdsMMeLf7bTthfz1JBWFeJf8zjVpmQQcea2IZRctM4Oz/to9OHGix51/3V1CTDVtxQtUR7TOrI0cKbdAmXwT6XZrzqw2LC7WD5Owj3KV/YxwFJrd8XcHYqSkpZLPnxibNK0pXUriSlE8wpoMO5Tk3gEPk+se+FOBWfMasayysa4eMbz33fNff5p3+IWspVFLuwWKtElPI/qdoWEDG5DaErZcxPK+hLtM4l8dPud06aKRz2UkJNnL4VZTBiJ84hl8kaYmXbTyuWzld+swb2+/NcLe3/UUGxLi4PmWWlMjUMwQPUUT3Hh+QeSmWIczf0xwskAscvlykNVQFE/Gyyy6MF9UvRFcCROaeNJlGrKXyWkmBaZYFiuaTB7dUaDnLaPJVj4kh9AkypHT+4N7KXhc3moXhZOMJkmh7ZKsiguaxCbFUx7bU023yWoiuiCC6USnCf9qvV0tSXKa8Eckp2OLmqR1bM3iMKOJ6Na/TNrWlKImcq7QtuqQ0YRwAajR5CKH+Pu82Y9rQrgA1Ghykq9t8mZnyaXgjCYX/sicYS0oxo58LWzsJ2LE9mbOsBYUNfkWLzkXq4plmN2ComgSiNUdggUg02nyTyTZCjdxk/U9R83CqibiowQLQKYdn5ySJfSwfMzmpkueynEFRZPBZ/IuigUg049jrWkw+LIqNlS7UVAkvZMvt0IqmpxXyf8UC0BWosmPiL02jlwCVTURI2CKBSBrqInanaSrqoomAooFIGumSbaImfMg02hCdPm8RBMxT6CbL7hkM6cYixQ1Kdt5/Nup8JPTfKV1k+xBjDSlFDUhWQCyMk0i7zgtGPMCq9j7FA/tjO/vKWpCsgBkJZq46SrvIqeJK4e5CnO+GpLThOrJHr2fTFJz/NzMknY3ia/VpNVWQZMU52OjJJpx+nNqpFuaIta62LGf0f4+yGsS2T3O9CuOnDKo2BEZajShWQAyjZ/McxuGHUeuDx7LV5R3RU1oFoCsqIl2W/n9ZLprrSrGYH5Rk76a3DtZTewyq+9JZVi18+B7mdOEaAHIMpp8XivOC7/b4TCOo3I2OU0o7tlKUDTRjTzqkdGE7oFsZb24PRlNiBaALOMn7WVRNSG5ApigaNIeVROqBSDrUROqBSDrUROqBSDrT5NrF9czRF+akC0AWX+akC0AWX+aUD6D3pcmXVzOFD1p0vroqUl60cQlXACy3vyEbgHIetOEbgHI+qqLj11czRj9aEL7Hh/9aEK4AGRyX3zlXOujiHvKUC4AWbzf07U6uG9DgjjtQjudpGs3VesUj5IeiiK6PylF7KeYtxZFLi2T7omZuuNzcBi24DCzxB4EiqfxM4ysig2OdXHv//z2x3INM+vmLh9SFpo398iivU15c0norokqeFers/BxrSPNvdN5vGV3KWX5GpI4xT980JhXyCUCf6bf91mLVUB9YJJnuN4PWrB//RuYAwAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAE+A+5eED9m7LMvgAAAABJRU5ErkJggg=="
                            }
                            alt=""
                            className="w-20"
                          />
                        </div>
                      </button>
                    );
                  })}
                </div>
              </div>

              <div className="grid gap-6">
                {/* <Button isAction size="lg" className="mx-6">
                  <span className="">Request Information</span>
                </Button> */}
                <div className="grid gap-3 border rounded-lg shadow-lg bg-gray-100 p-6">
                  <h1 className="text-xl font-extrabold text-primary">
                    Contact
                  </h1>
                  <div className="grid gap-y-1 px-6 pt-3">
                    <div className="flex items-center justify-between gap-6">
                      {/* <span className="font-bold text-sm">{studio?.email}</span> */}
                      <Input
                        size="sm"
                        type={"text"}
                        name={""}
                        placeholder={"Email"}
                        // value={newStudio?.email}
                        onChange={function (
                          e: React.ChangeEvent<HTMLInputElement>
                        ): void {
                          throw new Error("Function not implemented.");
                        }}
                        className={"w-full"}
                      />
                      <i className="fa-solid fa-arrow-up-right-from-square"></i>
                    </div>
                    <div className="flex items-center justify-between gap-6">
                      {/* <span className="font-bold text-sm">
                        {studio?.phone_number}
                      </span> */}
                      <Input
                        size="sm"
                        type={"text"}
                        name={""}
                        placeholder={"Phone Number"}
                        onChange={function (
                          e: React.ChangeEvent<HTMLInputElement>
                        ): void {
                          throw new Error("Function not implemented.");
                        }}
                        className={"w-full"}
                      />
                      <i className="fa-solid fa-square-phone text-lg"></i>
                    </div>
                    <div className="flex items-center justify-between gap-6">
                      {/* <span className="font-bold text-sm">
                        {studio?.address}
                      </span> */}
                      <Input
                        size="sm"
                        type={"text"}
                        name={""}
                        placeholder={"Address"}
                        onChange={function (
                          e: React.ChangeEvent<HTMLInputElement>
                        ): void {
                          throw new Error("Function not implemented.");
                        }}
                        className={"w-full"}
                      />
                      <i className="fa-solid fa-location-dot text-xl"></i>
                    </div>
                    <div className="flex items-center justify-between gap-6">
                      {/* <span className="font-bold text-sm">
                        {studio?.website}
                      </span> */}
                      <Input
                        size="sm"
                        type={"text"}
                        name={""}
                        placeholder={"Website"}
                        onChange={function (
                          e: React.ChangeEvent<HTMLInputElement>
                        ): void {
                          throw new Error("Function not implemented.");
                        }}
                        className={"w-full"}
                      />
                      <i className="fa-solid fa-globe"></i>{" "}
                    </div>
                  </div>
                </div>
                <div className="grid gap-3 border rounded-lg shadow-lg bg-gray-100 p-6">
                  <h1 className="text-xl font-extrabold text-primary">
                    Location
                  </h1>
                  <iframe
                    className="rounded-lg shadow-lg bg-gray-200"
                    width="100%"
                    height="100%"
                    src="https://maps.google.com/maps?width=100%25&amp;height=600&amp;hl=en&amp;q=1%20Grafton%20Street,%20Dublin,%20Ireland+(My%20Business%20Name)&amp;t=&amp;z=14&amp;ie=UTF8&amp;iwloc=B&amp;output=embed"
                  >
                    <a href="https://www.gps.ie/">gps devices</a>
                  </iframe>
                </div>
                {/* <div className="grid gap-3 border rounded-lg shadow-lg bg-gray-100 p-6">
                  <h1 className="text-xl font-extrabold text-primary">
                    Have the business call you
                  </h1>
                  <Button size="lg">
                    <span className="">Request a call</span>
                  </Button>
                </div> */}
              </div>
            </div>
            {/* main */}
            <div className="relative md:col-span-2 flex flex-col gap-6">
              {/* Info */}
              <div className="grid md:grid-cols-5 items-center gap-10">
                <div className="md:col-span-5 grid gap-3 pr-20">
                  {/* <div className="flex items-center gap-3">
                    <div className="flex items-center text-primary gap-2">
                      <i className="fa fa-check-circle"></i>
                      <span className="font-semibold">VERIFIED</span>
                    </div>
                    <div className="flex items-center text-green-500 gap-2">
                      <i className="fa-solid fa-clock"></i>
                      <span className="font-semibold">OPEN NOW</span>
                    </div>
                  </div> */}
                  {/* <div className="flex flex-wrap gap-3 pt-3">
                    {["Recording", "Production", "Social media support"].map(
                      (x: any) => {
                        return (
                          <span className="rounded-lg shadow-sm bg-gray-300 px-3 py-1 text-xs font-semibold">
                            {x}
                          </span>
                        );
                      }
                    )}
                  </div> */}
                </div>
              </div>

              {/* Title */}
              <h1 className="text-primary text-xl font-bold -mb-4">
                Studio Name :
              </h1>
              <Input
                type={"text"}
                name={""}
                placeholder={"Example"}
                onChange={function (
                  e: React.ChangeEvent<HTMLInputElement>
                ): void {
                  throw new Error("Function not implemented.");
                }}
                className={""}
              />

              {/* Bio */}
              <h1 className="text-primary text-xl font-bold -mb-4">
                Details :
              </h1>
              <TextArea
                placeHolder="BIO (write something catching about your studio ...)"
                rows={6}
              />

              {/* Actions */}
              {/* <div className="flex items-center px-10 gap-3 w-full">
                <Button isAction size="md">
                  <i className="fa-solid fa-star"></i>
                  <span className="">Add Review</span>
                </Button>
                <Button size="md">
                  <i className="fa-solid fa-share-from-square"></i>
                  <span className="">Share</span>
                </Button>
                <Button size="md">
                  <i className="fa-regular fa-bookmark"></i>
                  <span className="">Save</span>
                </Button>
              </div> */}

              {/* Rooms */}
              <div className="col-span-5 grid gap-6 mt-6">
                <div className="flex items-center justify-between gap-6">
                  <h1 className="text-primary text-xl font-bold">
                    Rooms & Equipements
                  </h1>
                </div>
                <div className="px-10">
                  <div className="w-full bg-white/30 p-3 rounded-lg">
                    <Tabs
                      aria-label="Tabs with icons"
                      style="underline"
                      className=""
                    >
                      {newStudio?.rooms.map((room: any, i: number) => {
                        return (
                          <Tabs.Item active={i === 0} title={room?.room_name}>
                            <div className="grid gap-3 px-10 py-6">
                              <p className="">
                                <span className="font-semibold pb-3 text-primary">
                                  Details :
                                </span>
                                <span className="pl-3">
                                  {room?.room_details}
                                </span>
                              </p>

                              <p className="">
                                <span className="font-semibold pb-3 text-primary">
                                  Price :
                                </span>
                                <span className="pl-3">{room?.room_price}</span>
                              </p>

                              <p className="">
                                <span className="font-semibold pb-3 text-primary">
                                  Capacity :
                                </span>
                                <span className="pl-3">
                                  {room?.room_capacity}
                                </span>
                              </p>

                              <div className="">
                                <span className="font-semibold pb-3 text-primary">
                                  Equipements :
                                </span>
                                <div className="flex flex-col pt-3 pl-6 h-[calc(100vh-30em)] overflow-auto">
                                  {Object.entries(room?.equipement_list).map(
                                    ([key, value], i) => {
                                      if (value instanceof Array) {
                                        return value.map(
                                          (item: any, i: number) => {
                                            return (
                                              <span className="font-semibold pl-5">
                                                - {item}
                                              </span>
                                            );
                                          }
                                        );
                                      } else {
                                        return (
                                          <>
                                            <div className="font-semibold">
                                              <i className="fa-solid fa-caret-right pr-2"></i>
                                              {key}
                                            </div>
                                            {Object.entries(
                                              value as Object
                                            ).map(([key, value], i) => {
                                              if (value instanceof Array) {
                                                return value.map(
                                                  (item: any, i: number) => {
                                                    return (
                                                      <span className="pl-5">
                                                        - {item}
                                                      </span>
                                                    );
                                                  }
                                                );
                                              } else {
                                                return (
                                                  <>
                                                    <div className="font-semibold pl-2">
                                                      <i className="fa-solid fa-caret-right pr-2"></i>
                                                      {key}
                                                    </div>
                                                    {Object.entries(
                                                      value as Object
                                                    ).map(([key, value], i) => {
                                                      if (
                                                        value instanceof Array
                                                      ) {
                                                        return value.map(
                                                          (
                                                            item: any,
                                                            i: number
                                                          ) => {
                                                            return (
                                                              <span className="pl-5">
                                                                - {item}
                                                              </span>
                                                            );
                                                          }
                                                        );
                                                      } else {
                                                        return (
                                                          <>
                                                            <div className="font-semibold pr-4">
                                                              <i className="fa-solid fa-caret-right pr-2"></i>
                                                              {key}
                                                            </div>
                                                            {Object.entries(
                                                              value as Object
                                                            ).map(
                                                              (
                                                                [key, value],
                                                                i
                                                              ) => {
                                                                if (
                                                                  value instanceof
                                                                  Array
                                                                ) {
                                                                  return value.map(
                                                                    (
                                                                      item: any,
                                                                      i: number
                                                                    ) => {
                                                                      return (
                                                                        <span className="pl-5">
                                                                          -{" "}
                                                                          {item}
                                                                        </span>
                                                                      );
                                                                    }
                                                                  );
                                                                } else {
                                                                  return value.map(
                                                                    (
                                                                      item: any,
                                                                      i: number
                                                                    ) => {
                                                                      return (
                                                                        <span className="pl-5">
                                                                          -{" "}
                                                                          {item}
                                                                        </span>
                                                                      );
                                                                    }
                                                                  );
                                                                }
                                                              }
                                                            )}
                                                          </>
                                                        );
                                                      }
                                                    })}
                                                  </>
                                                );
                                              }
                                            })}
                                          </>
                                        );
                                      }
                                    }
                                  )}
                                </div>
                              </div>
                            </div>
                          </Tabs.Item>
                        );
                      })}
                      <Tabs.Item title={"Add Room"}>
                        <div className="grid gap-3 px-10 py-6">
                          <p className="">
                            <span className="font-semibold pb-3 text-primary">
                              Room Name :
                            </span>
                            <Input
                              size="sm"
                              type={"text"}
                              name={""}
                              placeholder={""}
                              onChange={function (
                                e: React.ChangeEvent<HTMLInputElement>
                              ): void {
                                throw new Error("Function not implemented.");
                              }}
                              className={"ml-3"}
                            />
                          </p>

                          <p className="">
                            <span className="font-semibold pb-3 text-primary">
                              Capacity :
                            </span>
                            {/* <span className="pl-3">{room?.room_capacity}</span> */}
                            <Input
                              size="sm"
                              type={"text"}
                              name={""}
                              placeholder={""}
                              onChange={function (
                                e: React.ChangeEvent<HTMLInputElement>
                              ): void {
                                throw new Error("Function not implemented.");
                              }}
                              className={"ml-3"}
                            />
                          </p>

                          <p className="">
                            <span className="font-semibold pb-3 text-primary">
                              Price :
                            </span>
                            {/* <span className="pl-3">{room?.room_price}</span> */}
                            <Input
                              size="sm"
                              type={"text"}
                              name={""}
                              placeholder={""}
                              onChange={function (
                                e: React.ChangeEvent<HTMLInputElement>
                              ): void {
                                throw new Error("Function not implemented.");
                              }}
                              className={"ml-3"}
                            />
                          </p>

                          <p className="">
                            <span className="font-semibold pb-3 text-primary">
                              Details :
                            </span>
                            {/* <span className="pl-3">{room?.room_details}</span> */}
                            <TextArea />
                          </p>

                          <div className="">
                            <span className="font-semibold pb-3 text-primary">
                              Equipements :
                            </span>
                            <div className="flex flex-col pt-3 pl-6 h-[calc(100vh-30em)] overflow-auto">
                              {Object.entries(equipements).map(
                                ([key, value], i) => {
                                  return (
                                    <div className="grid">
                                      <div className="flex items-center gap-3">
                                        <input
                                          // onChange={handleChange}
                                          type="checkbox"
                                          name={key}
                                          // checked={
                                          //   filters.equipements.includes(key)
                                          //     ? true
                                          //     : false
                                          // }
                                          className=""
                                        />
                                        <label
                                          htmlFor=""
                                          className="text-sm font-medium"
                                        >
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
                                          {Object.entries(value as Object).map(
                                            ([key, value], i) => {
                                              return (
                                                <div className="grid">
                                                  <div className="flex items-center gap-3">
                                                    <input
                                                      // onChange={handleChange}
                                                      type="checkbox"
                                                      name={key}
                                                      className=""
                                                    />
                                                    <label
                                                      htmlFor=""
                                                      className="text-sm font-medium"
                                                    >
                                                      <button
                                                        onClick={() =>
                                                          toggleCat(key)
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
                                                        <span className="text-sm font-medium text-left">
                                                          {key}
                                                        </span>
                                                      </button>
                                                    </label>
                                                  </div>
                                                  {openedCat.includes(key) && (
                                                    <div className="p-2">
                                                      {(
                                                        value as Array<any>
                                                      ).map(
                                                        (
                                                          item: any,
                                                          i: number
                                                        ) => {
                                                          return (
                                                            <div className="flex items-center gap-3">
                                                              <input
                                                                // onChange={
                                                                //   handleChange
                                                                // }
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
                                            }
                                          )}
                                        </div>
                                      )}
                                    </div>
                                  );
                                }
                              )}
                            </div>
                          </div>
                          <Button
                            isAction
                            className="absolute bottom-6 right-40"
                          >
                            Save Room
                          </Button>
                        </div>
                      </Tabs.Item>
                    </Tabs>
                  </div>
                </div>
              </div>
            </div>
          </div>
          <div className="absolute -bottom-6 w-full flex items-center justify-center gap-6 -ml-10">
            <Button isAction size="lg" className="">
              Add Studio
            </Button>
            <Button size="lg" className="">
              Cancel
            </Button>
          </div>
        </div>
      </div>
    </div>
  );
}
