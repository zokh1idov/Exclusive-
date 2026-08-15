import { useEffect, useState } from "react";
import { products } from "../../../services/app";
import { Card } from "../../../components/Cards/Card";

function Products() {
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
      <div className="product">
        <div className="container_1200 px-5">
          <div className="mt-20">
            <div className="flex items-center gap-3">
              <div className="w-3 h-8 bg-red-700"></div>
              <h3 className="text-red-700 text-2xl">This Month</h3>
            </div>
            <div className="flex justify-between mt-4 ">
              <h1 className="text-2xl font-bold">Best Selling Products</h1>
              <button className="px-7 py-2 rounded-2xl bg-red-600">
                View All
              </button>
            </div>
            <div
              className="grid grid-cols-1 sm:grid-cols-1 md:grid-cols-3 lg:grid-cols-4
             justify-between mt-8 gap-6"
            >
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
          </div>
          <hr className="mt-20 text-gray-400" />
        </div>
      </div>
    </div>
  );
}

export default Products;
