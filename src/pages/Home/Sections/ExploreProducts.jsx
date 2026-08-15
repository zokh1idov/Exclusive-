import { useEffect, useState } from "react";
import { FaChevronCircleLeft } from "react-icons/fa";
import { FaChevronCircleRight } from "react-icons/fa";

import { products } from "../../../services/app";
import { Card } from "../../../components/Cards/Card";

function ExploreProducts() {
  const [apiData, setApiData] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    products().then((result) => {
      setApiData(result);
      setLoading(false);
    });
  }, []);

  if (loading) return <p>Yuklanmoqda...</p>;

  return (
    <div>
      <div className="ExploreProducts">
        <div className="container_1200 px-5">
          <div className="mt-20">
            <div className="flex items-center gap-3">
              <div className="w-3 h-8 bg-red-700"></div>
              <h3 className="text-red-700 text-2xl">Our Products </h3>
            </div>
            <div className="flex justify-between mt-4 ">
              <h1 className="text-2xl font-bold">Explore Our Products</h1>
              <div className="flex gap-5">
                <FaChevronCircleLeft size={30} />
                <FaChevronCircleRight size={30} />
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

            <div className="grid grid-cols-1 sm:grid-cols-1 md:grid-cols-3 lg:grid-cols-4 justify-between mt-8 gap-6">
              {apiData.slice(4, 8).map((item) => (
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
          </div>
        </div>
      </div>
    </div>
  );
}

export default ExploreProducts;
