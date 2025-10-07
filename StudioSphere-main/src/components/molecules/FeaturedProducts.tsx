import { Swiper, SwiperSlide } from "swiper/react";
import "swiper/css";
import "swiper/css/pagination";
// import "swiper/css/navigation";
// import "swiper/css/scrollbar";
import "swiper/css/a11y";
import "swiper/css/autoplay";
import ProductCard from "components/atoms/ProductCard";
import AppContext from "context/AppContext";
import { useContext, useState } from "react";
import Button from "components/ui/Button";
// import { A11y, Navigation, Pagination, Scrollbar } from "swiper/react";

export default function FeaturedProducts() {
  const { filteredStudios } = useContext(AppContext);
  const [activeTab, setActiveTab] = useState(0);

  return (
    <div className="grid p-6 md:px-20 bg-pink-100 border border-primary mt-6">
      {/* <h1 className="font-extrabold text-3xl text-center font-poppins">
        Featured Studios
      </h1> */}
      <div className="flex items-center justify-center gap-6 -mt-12">
        <Button
          onClick={() => setActiveTab(0)}
          isAction={activeTab === 0}
          className="border border-primary"
        >
          Featured Studios
        </Button>
        <Button
          onClick={() => setActiveTab(1)}
          isAction={activeTab === 1}
          className="border border-primary"
        >
          New added Studios
        </Button>
      </div>

      <div className="">
        <div className="relative grid gap-6 p-6 w-full">
          {/* <div className="flex items-center justify-between gap-6">
            <h1 className=" absolute -top-4 bg-gray-200 text-primary text-2xl font-semibold px-3">
              Related Studios
            </h1>
          </div> */}
          <div className="flex items-center gap-3">
            <Swiper
              className="w-[calc(100vw-15em)] px-10"
              // modules={[Navigation, Pagination, Scrollbar, A11y]}
              spaceBetween={20}
              slidesPerView={
                window.innerWidth > 1050 ? 4 : window.innerWidth > 500 ? 2 : 1
              }
              navigation
              pagination={{
                clickable: true,
              }}
              scrollbar={{ draggable: true }}
            >
              {activeTab === 0
                ? filteredStudios.slice(0, 10).map((item: any, i: number) => {
                    return (
                      <SwiperSlide key={i} className="">
                        <ProductCard studio={item} />
                      </SwiperSlide>
                    );
                  })
                : filteredStudios.slice(filteredStudios.length-11, filteredStudios.length-1).map((item: any, i: number) => {
                    return (
                      <SwiperSlide key={i} className="">
                        <ProductCard studio={item} />
                      </SwiperSlide>
                    );
                  })}
            </Swiper>
          </div>
        </div>
      </div>
    </div>
  );
}
