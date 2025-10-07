import { useState, useEffect, createContext, FC } from "react";
import data_from_json from "context/data/data.json";

const AppContext = createContext<Partial<any>>({});
export default AppContext;

export const AppProvider = ({ children }: any) => {
  const [isSidebarOpen, setIsSidbarOpen] = useState<boolean>(true);
  const toggleSidebar = () => setIsSidbarOpen(!isSidebarOpen);

  const [isLoading, setIsLoading] = useState<boolean>(false);

  const [equipements, setEquipements] = useState(data_from_json.equipements);
  const [studios, setStudios] = useState(data_from_json.studios);
  const [filteredStudios, setFilteredStudios] = useState(
    data_from_json.studios
  );
  const [filters, setFilters] = useState<any>({
    searchTerm: "",
    price: "$$",
    suggestions: [],
    category: "Production",
    features: [],
    equipements: [],
    distance: null,
    n_rooms: 1,
    user_location: null
  });

  useEffect(() => {
    console.log("Filters : ", filters);
    filterData();
  }, [filters]);

  function filterData() {
    setFilteredStudios([...studios]);

    let F_searchTerm: any[] = [];
    if (filters.searchTerm) {
      F_searchTerm = studios.filter((x: any) =>
        x.studio_name.toLowerCase().includes(filters.searchTerm.toLowerCase())
      );
    }

    let F_price: any[] = [];
    if (filters.price) {
      F_price = studios.filter((x: any) => {
        x.rooms.map((room: any) => {
          if (room?.room_price) {
            return true;
          } else {
            return false;
          }
        });
      });
    }

    let F_n_rooms: any[] = [];
    if (filters.n_rooms) {
      F_n_rooms = studios.filter((x: any) => x.n_rooms >= filters.n_rooms);
    }

    let F_equipements: any[] = [];
    if (filters.equipements.length) {
      let matrix: any = [];
      filters.equipements.map((equip: any, i: number) => {
        matrix[i] = [];
        studios.map((x) => {
          x.rooms.map((room: any) => {
            Object.entries(room.equipement_list).map(([key, value]) => {
              if (key === equip) {
                matrix[i].push(x);
              } else {
                Object.entries(value as Object).map(([key, value]) => {
                  if (value instanceof Array) {
                    if (key === equip) {
                      matrix[i].push(x);
                    }
                  } else {
                    Object.entries(value as Object).map(([key, value]) => {
                      if (key === equip) {
                        matrix[i].push(x);
                      } else {
                        Object.entries(value as Object).map(([key, value]) => {
                          if (key === equip) {
                            matrix[i].push(x);
                          } else {
                            Object.entries(value as Object).map(
                              ([key, value]) => {
                                if (key === equip) {
                                  matrix[i].push(x);
                                }
                              }
                            );
                          }
                        });
                      }
                    });
                  }
                });
              }
            });
          });
        });
        F_equipements = matrix[0];
        for (let i = 1; i < matrix.length; i++) {
          F_equipements = F_equipements.filter((x: any) =>
            matrix[i].includes(x)
          );
        }
      });
    }

    let intersection: any = studios;
    if (filters.searchTerm !== "") {
      intersection = intersection.filter((x: any) => F_searchTerm.includes(x));
    }
    if (F_price.length) {
      intersection = intersection.filter((x: any) => F_price.includes(x));
    }
    if (F_n_rooms.length) {
      intersection = intersection.filter((x: any) => F_n_rooms.includes(x));
    }
    if (F_equipements.length) {
      intersection = intersection.filter((x: any) => F_equipements.includes(x));
    }
    setFilteredStudios([...intersection]);
  }

  const [savedItems, setSavedItems] = useState<any[]>([
    {
      studio_name: "House Of Hits",
      Website: "https://a2fstudios.com",
      phone_number: "(305) 257-9998",
      classity: "",
      email: "",
      address: "2020 NW Miami Ct Ste 203 Miami, FL 33127",
      bio: "Welcome to A2F Studios, A World Class Facility located in the heart of Miami, FL. Home to world-renowned luxury Recording Suites, a high-end recording experience often compared to some of the most elite hospitality destinations. A2F is a uniquely creative haven that is a sanctuary to some of the greatest artists in the world; from Drake and Anuel to Karol G, ASAP Rocky, and many more who have frequently experienced the rich, vibrant and luxurious A2F experience. Look no further; we welcome you to our Grammy Award Winning Facility, an experience like none other.",
      n_rooms: "",
      room_details: [
        {
          room_name: "",
          Room_details: "",
          room_price: "",
          room_capacity: "",
          room_console: "",
          room_monitors: "",
          room_microphones: "",
          room_outboard_gear: "",
          room_plugins_and_instruments: "",
          room_instruments: "",
          equipment_list: "",
          link_equipment: "",
          promotional_info: "",
          packages: "",
          others: "",
        },
      ],
      image: "1.jpg",
      features: ["Recording", "Production"],
    },
    {
      studio_name: "A2F Creatives",
      Website: "https://a2fstudios.com",
      phone_number: "(305) 257-9998",
      classity: "",
      email: "",
      address: "2020 NW Miami Ct Ste 203 Miami, FL 33127",
      bio: "Welcome to A2F Studios, A World Class Facility located in the heart of Miami, FL. Home to world-renowned luxury Recording Suites, a high-end recording experience often compared to some of the most elite hospitality destinations. A2F is a uniquely creative haven that is a sanctuary to some of the greatest artists in the world; from Drake and Anuel to Karol G, ASAP Rocky, and many more who have frequently experienced the rich, vibrant and luxurious A2F experience. Look no further; we welcome you to our Grammy Award Winning Facility, an experience like none other.",
      n_rooms: "",
      room_details: [
        {
          room_name: "",
          Room_details: "",
          room_price: "",
          room_capacity: "",
          room_console: "",
          room_monitors: "",
          room_microphones: "",
          room_outboard_gear: "",
          room_plugins_and_instruments: "",
          room_instruments: "",
          equipment_list: "",
          link_equipment: "",
          promotional_info: "",
          packages: "",
          others: "",
        },
      ],
      image: "3.jpg",
      features: ["Recording"],
    },
  ]);
  // const addToSavedItems = (item: any) => setSavedItems([...savedItems, item]);
  // const RemoveFromSavedItems = (item: any) => setSavedItems([...savedItems.filter((x) => x != item)]);

  useEffect(() => {}, []);

  return (
    <AppContext.Provider
      value={{
        isSidebarOpen,
        toggleSidebar,
        isLoading,
        setIsLoading,
        equipements,
        setEquipements,
        filteredStudios,
        setFilteredStudios,
        filters,
        setFilters,
      }}
    >
      {children}
    </AppContext.Provider>
  );
};
