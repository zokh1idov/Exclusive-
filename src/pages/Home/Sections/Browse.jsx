import { FaChevronCircleLeft, FaChevronCircleRight } from "react-icons/fa";

import { useEffect, useRef, useState } from "react";
import Category from "../../../components/Cards/Category";
import { getCategory } from "../../../services/app.js";

function Browse() {
  const [categories, setCategories] = useState([]);
  const [loading, setLoading] = useState(true);
  const scrollRef = useRef(null);

  useEffect(() => {
    getCategory()
      .then((result) => {
        setCategories(result);
        setLoading(false);
      })
      .catch((error) => {
        console.log(error);
        setLoading(false);
      });
  }, []);

  const scroll = (direction) => {
    if (!scrollRef.current) return;
    const amount = 200;
    scrollRef.current.scrollBy({
      left: direction === "left" ? -amount : amount,
      behavior: "smooth",
    });
  };

  if (loading) {
    return "Yuklanmoqda...";
  }

  return (
    <div>
      <div className="Browse">
        <div className="container_1200 px-4 sm:px-0">
          <div>
            <div className="flex gap-4 sm:gap-5 items-center mt-8 sm:mt-[40px] ">
              <div className="bg-red-700 w-3 h-6 sm:w-4 sm:h-8"></div>

              <h3 className="text-lg sm:text-2xl text-red-700">Categories</h3>
            </div>

            <div className="flex justify-between items-center mt-4 sm:mt-5 gap-3">
              <h1 className="text-lg sm:text-xl font-bold">Browse By Category</h1>

              <div className="flex gap-2 sm:gap-3 shrink-0">
                <button
                  onClick={() => scroll("left")}
                  aria-label="Scroll left"
                  className="cursor-pointer"
                >
                  <FaChevronCircleLeft size={24} className="sm:w-[30px] sm:h-[30px]" />
                </button>
                <button
                  onClick={() => scroll("right")}
                  aria-label="Scroll right"
                  className="cursor-pointer"
                >
                  <FaChevronCircleRight size={24} className="sm:w-[30px] sm:h-[30px]" />
                </button>
              </div>
            </div>

            <div
              ref={scrollRef}
              className="flex sm:justify-between gap-5 sm:gap-3 mt-6 sm:mt-10 overflow-x-auto sm:overflow-visible pb-2 sm:pb-0 no-scrollbar snap-x snap-mandatory"
            >
              {categories.map((item) => (
                <div key={item.id} className="shrink-0 snap-start">
                  <Category
                    img={`https://ecommercev01.pythonanywhere.com/media/category-images/brand.png`}
                    title={item.title}
                  />
                </div>
              ))}
            </div>

            <hr className="mt-10 sm:mt-20 text-gray-400" />
          </div>
        </div>
      </div>
    </div>
  );
}

export default Browse;