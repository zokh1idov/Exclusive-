

import { useEffect, useState } from "react";
import { products } from "../../../services/app.js";
import { Card } from "../../../components/Cards/Card.jsx";
function FlashSale() {
  const [apiData, setApiData] = useState([]);
  useEffect(() => {
    products().then(setApiData);
  }, []);
  return (
    <div>
      <div className="flashSale ">
        <div className="container_1200 px-5">
          <hr className="mt-10 text-gray-400" />

          <div className="flex gap-5 items-center mt-5">
            <div className="bg-red-700 w-4 h-8"></div>
            <h3 className="text-2xl text-red-700">Today's</h3>
          </div>
        <div className="flex gap-3 sm:gap-4 md:gap-6 text-center">
  <div>
    <h3 className="text-xs sm:text-sm md:text-base">Days</h3>
    <h1 className="text-lg sm:text-xl md:text-2xl font-bold">
    </h1>
  </div>
  <div>
    <h3 className="text-xs sm:text-sm md:text-base">Hours</h3>
    <h1 className="text-lg sm:text-xl md:text-2xl font-bold">
    </h1>
  </div>
  <div>
    <h3 className="text-xs sm:text-sm md:text-base">Minutes</h3>
    <h1 className="text-lg sm:text-xl md:text-2xl font-bold">
    </h1>
  </div>
  <div>
    <h3 className="text-xs sm:text-sm md:text-base">Seconds</h3>
    <h1 className="text-lg sm:text-xl md:text-2xl font-bold">
    </h1>
  </div>
</div>

          <div className="grid grid-cols-1 sm:grid-cols-1 md:grid-cols-3 lg:grid-cols-4 justify-between mt-8 gap-6">
            {apiData.slice(0, 4).map((item) => (
              <Card
                key={item.id}
                img={`https://ecommercev01.pythonanywhere.com${item.pictures[0]}`}
                title={item.title}
                sale={item.price}
                sell={item.discount_price}
                discount={item.discount_percent}
                see={item.review_quantity}
              />
            ))}
          </div>
          <div className="flex justify-center mt-22">
            <button className="bg-red-700 text-white rounded-2xl px-10 py-5">
              View All Products
            </button>
          </div>

          <hr className="mt-10 text-gray-400" />
        </div>
      </div>
    </div>
  );
}

export default FlashSale;